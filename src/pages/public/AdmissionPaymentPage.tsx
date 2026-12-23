import React, { useState, useEffect, useMemo } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CreditCard, Loader2, Upload } from 'lucide-react';
import { Grade, AdmissionItem, NotificationType, AdmissionSettings, User, OnlineAdmission } from '@/types';
import { resizeImage, uploadToImgBB } from '@/utils';
import { DEFAULT_ADMISSION_SETTINGS, UNIFORM_SIZES } from '@/constants';
import { db } from '@/firebaseConfig';
import PublicPageShell from '@/components/PublicPageShell';

const { useParams, useLocation, Link, useNavigate } = ReactRouterDOM as any;

interface AdmissionPaymentPageProps {
    addNotification: (message: string, type: NotificationType, title?: string) => void;
    admissionConfig?: AdmissionSettings;
    user: User | null;
    schoolConfig: { paymentQRCodeUrl?: string; upiId?: string };
}

const AdmissionPaymentPage: React.FC<AdmissionPaymentPageProps> = ({
    addNotification,
    admissionConfig = DEFAULT_ADMISSION_SETTINGS,
    schoolConfig,
}) => {
    const { admissionId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const [admissionDetails, setAdmissionDetails] = useState<OnlineAdmission | null>(null);
    const [isLoadingDetails, setIsLoadingDetails] = useState(true);

    const [selectedItems, setSelectedItems] = useState<Record<string, { quantity: number; size?: string }>>({});
    const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [paymentSubmitted, setPaymentSubmitted] = useState(false);

    useEffect(() => {
        const fetchDetails = async () => {
            if (location.state) {
                setAdmissionDetails(prev => ({ ...prev, ...(location.state as Partial<OnlineAdmission>) }));
            } else if (admissionId) {
                try {
                    const docRef = db.collection('online_admissions').doc(admissionId);
                    const doc = await docRef.get();
                    if (doc.exists) {
                        setAdmissionDetails({ id: doc.id, ...doc.data() } as OnlineAdmission);
                    } else {
                        addNotification('Admission record not found.', 'error');
                    }
                } catch (error: any) {
                    console.error('Error fetching admission details:', error);
                    const msg = error?.code === 'permission-denied'
                        ? 'Permission denied. Please contact the school office.'
                        : 'Failed to load admission details.';
                    addNotification(msg, 'error');
                }
            }
            setIsLoadingDetails(false);
        };

        fetchDetails();
    }, [admissionId, location.state, addNotification]);

    useEffect(() => {
        if (admissionDetails?.paymentStatus === 'paid' || admissionDetails?.paymentStatus === 'pending') {
            setPaymentSubmitted(true);
        }
    }, [admissionDetails]);

    const { admissionGrade: grade, studentType = 'Newcomer' } = admissionDetails || {};

    const feeStructure = useMemo(() => {
        const structures = (admissionConfig.feeStructure || DEFAULT_ADMISSION_SETTINGS.feeStructure) as any;
        if (studentType === 'Existing') return structures.existingStudent;
        if (studentType === 'Boarder') return structures.boarder ?? structures.newStudent;
        return structures.newStudent;
    }, [admissionConfig, studentType]);

    const baseFeeTotal = useMemo(() => {
        if (!feeStructure) return 0;
        const oneTimeTotal = (feeStructure.oneTime || []).reduce((sum: number, item: any) => sum + item.amount, 0);
        const annualTotal = (feeStructure.annual || []).reduce((sum: number, item: any) => sum + item.amount, 0);
        return oneTimeTotal + annualTotal;
    }, [feeStructure]);

    const notebookPrice = useMemo(
        () => (grade && admissionConfig.notebookPrices[grade as Grade] ? admissionConfig.notebookPrices[grade as Grade] : 0),
        [grade, admissionConfig.notebookPrices]
    );

    const allItems = useMemo(() => {
        const items = [
            { name: `Notebook Set (${grade})`, price: notebookPrice, mandatory: false, checkable: true, hasSize: false, sizes: undefined, priceBySize: undefined },
        ];
        admissionConfig.items.forEach(itemConfig => {
            items.push({
                name: itemConfig.name,
                price: itemConfig.price,
                priceBySize: itemConfig.priceBySize,
                mandatory: itemConfig.mandatory,
                checkable: !itemConfig.mandatory,
                hasSize: itemConfig.type === 'uniform',
                sizes: itemConfig.type === 'uniform' ? UNIFORM_SIZES : undefined,
            });
        });
        return items;
    }, [grade, notebookPrice, admissionConfig]);

    useEffect(() => {
        const mandatory: Record<string, { quantity: number; size?: string }> = {};
        allItems.forEach(item => {
            if (item.mandatory) mandatory[item.name] = { quantity: 1 };
        });
        setSelectedItems(mandatory);
    }, [allItems]);

    const merchandiseTotal = useMemo(() => {
        return (Object.entries(selectedItems) as [string, { quantity: number; size?: string }][]).reduce((total, [itemName, details]) => {
            const item = allItems.find(i => i.name === itemName);
            if (!item) return total;
            let effectivePrice = item.price;
            if (item.hasSize && details.size && item.priceBySize && item.priceBySize[details.size]) {
                effectivePrice = item.priceBySize[details.size];
            }
            return total + effectivePrice * details.quantity;
        }, 0);
    }, [selectedItems, allItems]);

    const grandTotal = baseFeeTotal + merchandiseTotal;

    const handleItemToggle = (itemName: string, isChecked: boolean) => {
        setSelectedItems(prev => {
            const newItems = { ...prev };
            if (isChecked) {
                const item = allItems.find(i => i.name === itemName);
                newItems[itemName] = { quantity: 1, size: item?.hasSize ? UNIFORM_SIZES[0] : undefined };
            } else {
                delete newItems[itemName];
            }
            return newItems;
        });
    };

    const handleSizeChange = (itemName: string, size: string) => {
        setSelectedItems(prev => ({ ...prev, [itemName]: { ...prev[itemName], size } }));
    };

    const getItemPriceDisplay = (item: typeof allItems[0], selectedSize?: string) => {
        if (item.hasSize && item.priceBySize) {
            if (selectedSize && item.priceBySize[selectedSize]) return item.priceBySize[selectedSize];
            const prices = Object.values(item.priceBySize);
            if (prices.length > 0) {
                const min = Math.min(...(prices as number[]));
                const max = Math.max(...(prices as number[]));
                if (min !== max) return `${min} - ${max}`;
            }
        }
        return item.price;
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setScreenshotFile(e.target.files[0]);
        }
    };

    const handleSubmitPayment = async () => {
        if (!screenshotFile) {
            addNotification('Please upload a screenshot of your payment to confirm.', 'error');
            return;
        }
        if (!admissionId) return;

        setIsUploading(true);
        try {
            const resized = await resizeImage(screenshotFile, 800, 800, 0.8);
            const url = await uploadToImgBB(resized);

            const itemsToPurchase: AdmissionItem[] = (Object.entries(selectedItems) as [string, { quantity: number; size?: string }][]).map(([itemName, details]) => {
                const item = allItems.find(i => i.name === itemName)!;
                let price = item.price;
                if (item.hasSize && details.size && item.priceBySize) {
                    price = item.priceBySize[details.size] ?? item.price;
                }
                return {
                    name: itemName,
                    price: price ?? 0,
                    quantity: details.quantity ?? 1,
                    ...(details.size ? { size: details.size } : {}),
                };
            });

            const updatePayload = JSON.parse(
                JSON.stringify(
                    {
                        paymentStatus: 'pending',
                        paymentAmount: grandTotal ?? 0,
                        paymentScreenshotUrl: url,
                        purchasedItems: itemsToPurchase,
                    },
                    (_, v) => (v === undefined ? null : v)
                )
            );

            await db.collection('online_admissions').doc(admissionId).update(updatePayload);
            setPaymentSubmitted(true);
        } catch (error) {
            console.error('Payment submission failed:', error);
            addNotification('Failed to submit payment proof. Please try again.', 'error');
        } finally {
            setIsUploading(false);
        }
    };

    if (isLoadingDetails) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] bg-[#F8F6F0]">
                <Loader2 className="w-8 h-8 animate-spin text-[#142B49]" aria-label="Loading" />
            </div>
        );
    }

    if (!admissionDetails) {
        return (
            <PublicPageShell
                eyebrow="Admission Payment"
                title="Admission Details Not Found"
                subtitle="We could not locate the requested admission record."
                breadcrumbs={[
                    { label: 'Home', to: '/' },
                    { label: 'Admissions', to: '/admissions' },
                    { label: 'Payment' },
                ]}
                heroTone="ivory"
                heroAlign="center"
                heroChildren={
                    <Link
                        to="/admissions/status"
                        className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#142B49] text-white font-semibold text-sm hover:bg-[#1C3B63] transition-colors"
                    >
                        Check Application Status
                    </Link>
                }
            >
                <div className="py-12" />
            </PublicPageShell>
        );
    }

    const studentTypeLabel =
        studentType === 'Boarder'
            ? 'Boarder / Residential'
            : studentType === 'Existing'
            ? 'Existing Student'
            : 'New Student';

    return (
        <PublicPageShell
            eyebrow="Bethel Mission School · Champhai"
            title="Admission Payment"
            subtitle={
                <div className="space-y-1.5">
                    <p>
                        Finalize application for <strong className="text-white">{admissionDetails.studentName}</strong> &middot;{' '}
                        <span className="text-[#D3B683] font-semibold">{studentTypeLabel}</span>
                    </p>
                    {studentType === 'Boarder' && (
                        <p className="text-sm text-[#F8F6F0]/80">
                            Residential / boarding fees are included in the base fee total below.
                        </p>
                    )}
                </div>
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Admissions', to: '/admissions' },
                { label: 'Payment' },
            ]}
            heroTone="navy"
            heroAlign="left"
            containerClassName="max-w-5xl"
        >
            <section className="py-12 sm:py-16 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                    <div className="bg-white border border-[#142B49]/12 p-6 sm:p-10 rounded-2xl shadow-sm">
                        <div className="mb-7">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#142B49] hover:text-[#8C6D3B] transition-colors cursor-pointer"
                            >
                                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                <span>Back</span>
                            </button>
                        </div>

                        {paymentSubmitted ? (
                            <div className="text-center py-8 sm:py-10">
                                <CheckCircle2 className="w-14 h-14 text-[#8C6D3B] mx-auto mb-4" aria-hidden="true" />
                                <h2 className="font-serif-editorial text-3xl font-bold text-[#142B49]">
                                    Application Submitted!
                                </h2>
                                <p className="text-[#252A32]/80 mt-3 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
                                    You have successfully submitted the admission forms. Please use this reference ID to collect merchandise from the school.
                                </p>
                                <div className="mt-7 inline-block bg-[#F8F6F0] border border-[#C5A46D] rounded-xl px-8 py-5">
                                    <p className="text-xs text-[#8C6D3B] font-bold uppercase tracking-[0.18em] mb-1.5">
                                        Reference ID
                                    </p>
                                    <p className="font-tabular text-2xl font-bold text-[#142B49]">{admissionId}</p>
                                    <button
                                        type="button"
                                        onClick={() => navigator.clipboard.writeText(admissionId)}
                                        className="mt-3 text-xs font-semibold text-[#8C6D3B] hover:text-[#142B49] underline cursor-pointer"
                                    >
                                        Copy to Clipboard
                                    </button>
                                </div>
                                <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
                                    <Link
                                        to="/"
                                        className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#142B49]/25 text-[#142B49] font-semibold text-sm hover:bg-[#142B49] hover:text-white transition-colors"
                                    >
                                        Go to Homepage
                                    </Link>
                                    <Link
                                        to="/admissions/status"
                                        className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#C5A46D] hover:bg-[#D3B683] text-[#142B49] font-semibold text-sm transition-colors"
                                    >
                                        Check Status
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                                    <div className="lg:order-2 space-y-6">
                                        <div className="p-6 bg-[#F8F6F0] border border-[#142B49]/10 rounded-xl space-y-3">
                                            <h2 className="font-serif-editorial text-xl font-bold text-[#142B49]">
                                                Payment Instructions
                                            </h2>
                                            <ol className="list-decimal list-inside text-sm text-[#252A32]/85 space-y-2 leading-relaxed">
                                                <li>Calculate your total amount on the left.</li>
                                                <li>Pay the total amount using the QR Code or UPI ID below.</li>
                                                <li>Take a screenshot of the successful payment.</li>
                                                <li>Upload the screenshot and submit for verification.</li>
                                            </ol>
                                        </div>
                                        <div className="p-6 bg-white rounded-xl border border-[#C5A46D]/70">
                                            <div className="flex flex-col items-center">
                                                {schoolConfig.paymentQRCodeUrl ? (
                                                    <img
                                                        src={schoolConfig.paymentQRCodeUrl}
                                                        alt="School Payment QR Code"
                                                        className="w-48 h-48 border border-[#142B49]/15 p-1.5 rounded-lg bg-white"
                                                    />
                                                ) : (
                                                    <div className="w-48 h-48 bg-[#F8F6F0] border border-dashed border-[#C5A46D]/50 flex items-center justify-center text-[#252A32]/55 rounded-lg text-sm font-medium">
                                                        QR Not Set
                                                    </div>
                                                )}
                                                <p className="mt-4 text-sm font-semibold text-[#142B49]">
                                                    UPI ID:{' '}
                                                    <span className="font-tabular text-[#8C6D3B] font-bold">
                                                        {schoolConfig.upiId}
                                                    </span>
                                                </p>
                                            </div>
                                            <div className="mt-6 pt-5 border-t border-[#142B49]/10">
                                                <label htmlFor="payment-screenshot" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#142B49] mb-2.5">
                                                    <Upload className="w-4 h-4 text-[#8C6D3B]" aria-hidden="true" />
                                                    <span>Upload Payment Screenshot*</span>
                                                </label>
                                                <input
                                                    id="payment-screenshot"
                                                    type="file"
                                                    onChange={handleFileChange}
                                                    accept="image/*"
                                                    className="block w-full text-sm text-[#252A32]/80 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:uppercase file:tracking-wide file:bg-[#142B49] file:text-white hover:file:bg-[#1C3B63] cursor-pointer"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:order-1 space-y-3.5">
                                        <h2 className="font-serif-editorial text-xl font-bold text-[#142B49] border-b border-[#142B49]/12 pb-3">
                                            Additional Items (Optional)
                                        </h2>
                                        {allItems.map(item => {
                                            const currentSize = selectedItems[item.name]?.size;
                                            const displayPrice = getItemPriceDisplay(item, currentSize);
                                            return (
                                                <div
                                                    key={item.name}
                                                    className={`p-4 border rounded-xl flex flex-wrap items-center justify-between gap-3 ${
                                                        item.mandatory
                                                            ? 'bg-[#F8F6F0] border-[#C5A46D]/60'
                                                            : 'bg-white border-[#142B49]/12 hover:border-[#C5A46D] transition-colors'
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3.5">
                                                        {item.checkable && (
                                                            <input
                                                                type="checkbox"
                                                                checked={!!selectedItems[item.name]}
                                                                onChange={e => handleItemToggle(item.name, e.target.checked)}
                                                                className="h-5 w-5 accent-[#142B49] rounded"
                                                            />
                                                        )}
                                                        <div>
                                                            <p className="font-semibold text-[#142B49] text-sm sm:text-base">{item.name}</p>
                                                            <p className="text-sm text-[#8C6D3B] font-semibold font-tabular">&#8377;{displayPrice}</p>
                                                        </div>
                                                    </div>
                                                    {item.hasSize && selectedItems[item.name] && (
                                                        <select
                                                            value={selectedItems[item.name]?.size}
                                                            onChange={e => handleSizeChange(item.name, e.target.value)}
                                                            className="rounded-lg border border-[#142B49]/25 bg-[#F8F6F0] px-3 py-1.5 text-sm text-[#142B49] focus:outline-none focus:border-[#142B49]"
                                                        >
                                                            {item.sizes?.map(size => (
                                                                <option key={size} value={size}>
                                                                    Size: {size}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="mt-10 border-t border-[#142B49]/12 pt-8">
                                    <div className="max-w-md ml-auto space-y-4">
                                        <div className="p-5 bg-[#F8F6F0] rounded-xl space-y-2.5 border border-[#C5A46D]/45">
                                            <div className="flex justify-between text-sm font-medium">
                                                <span className="text-[#252A32]/80">
                                                    Base Fees
                                                    {studentType === 'Boarder' && (
                                                        <span className="ml-2 text-xs text-[#8C6D3B] font-semibold">(incl. boarding)</span>
                                                    )}
                                                </span>
                                                <span className="font-tabular font-semibold text-[#142B49]">&#8377;{baseFeeTotal}</span>
                                            </div>
                                            <div className="flex justify-between text-sm font-medium">
                                                <span className="text-[#252A32]/80">Additional Items</span>
                                                <span className="font-tabular font-semibold text-[#142B49]">&#8377;{merchandiseTotal}</span>
                                            </div>
                                            <div className="flex justify-between items-baseline font-bold text-[#142B49] pt-3 border-t border-[#C5A46D]/50">
                                                <span className="text-base">Grand Total</span>
                                                <span className="font-serif-editorial font-tabular text-2xl text-[#8C6D3B]">
                                                    &#8377;{grandTotal}
                                                </span>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleSubmitPayment}
                                            disabled={isUploading || !screenshotFile}
                                            className="w-full min-h-[52px] rounded-xl bg-[#142B49] hover:bg-[#1C3B63] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                                        >
                                            {isUploading ? (
                                                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                                            ) : (
                                                <CreditCard className="w-5 h-5 text-[#C5A46D]" aria-hidden="true" />
                                            )}
                                            <span>{isUploading ? 'Submitting...' : 'Submit Payment Proof'}</span>
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default AdmissionPaymentPage;
