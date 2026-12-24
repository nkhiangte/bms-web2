import React from 'react';
import { Shirt, BookOpen } from 'lucide-react';
import EditableContent from '@/components/EditableContent';
import PublicPageShell from '@/components/PublicPageShell';
import { User } from '@/types';

interface SuppliesPageProps {
    user: User | null;
}

const SuppliesPage: React.FC<SuppliesPageProps> = ({ user }) => {
    return (
        <PublicPageShell
            eyebrow="Student Requirements"
            title={
                <EditableContent
                    id="supplies_title"
                    defaultContent="School Supplies"
                    type="text"
                    user={user}
                />
            }
            subtitle={
                <EditableContent
                    id="supplies_subtitle"
                    defaultContent="Information on uniforms, books, and stationery."
                    type="text"
                    user={user}
                />
            }
            breadcrumbs={[
                { label: 'Home', to: '/' },
                { label: 'Admissions', to: '/admissions' },
                { label: 'School Supplies' },
            ]}
            heroTone="navy"
            heroAlign="left"
            heroBackdrop={
                <EditableContent
                    id="supplies_bg"
                    defaultContent="/assets/school/campus.jpg"
                    type="image"
                    user={user}
                    className="w-full h-full object-cover"
                    imgAlt="Bethel Mission School Campus"
                />
            }
        >
            <section className="py-16 sm:py-20 bg-[#F8F6F0]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        <article className="bg-white border border-[#2A3445]/12 rounded-2xl p-7 sm:p-9 shadow-sm">
                            <div className="w-11 h-11 rounded-xl bg-[#2A3445] text-[#D3B683] flex items-center justify-center mb-5">
                                <Shirt className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                                <EditableContent
                                    id="supplies_uniform_title"
                                    defaultContent="School Uniform"
                                    type="text"
                                    user={user}
                                />
                            </h2>
                            <div className="mt-3 h-[2px] w-12 bg-[#C5A46D]" />
                            <div className="mt-5 text-sm sm:text-base leading-relaxed text-[#252A32]/85">
                                <EditableContent
                                    id="supplies_uniform_content"
                                    defaultContent="All students are required to wear the prescribed school uniform on all working days. The uniform policy is strictly enforced to promote a sense of discipline and belonging. Uniforms are available at the designated school store."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                        </article>

                        <article className="bg-white border border-[#2A3445]/12 rounded-2xl p-7 sm:p-9 shadow-sm">
                            <div className="w-11 h-11 rounded-xl bg-[#2A3445] text-[#D3B683] flex items-center justify-center mb-5">
                                <BookOpen className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#2A3445]">
                                <EditableContent
                                    id="supplies_books_title"
                                    defaultContent="Textbooks & Stationery"
                                    type="text"
                                    user={user}
                                />
                            </h2>
                            <div className="mt-3 h-[2px] w-12 bg-[#C5A46D]" />
                            <div className="mt-5 text-sm sm:text-base leading-relaxed text-[#252A32]/85">
                                <EditableContent
                                    id="supplies_books_content"
                                    defaultContent="A list of prescribed textbooks for each class will be provided at the beginning of the academic session. Parents are requested to procure the books and necessary stationery items before the classes commence. Some items may be available at the school supply store."
                                    type="textarea"
                                    user={user}
                                />
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </PublicPageShell>
    );
};

export default SuppliesPage;
