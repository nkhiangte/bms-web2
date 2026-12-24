import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Headphones, Radio } from 'lucide-react';
import { PodcastEpisode } from '@/types';
import { formatDateForDisplay } from '@/utils';
import { PodcastIcon } from '@/components/Icons';
import PublicPageShell from '@/components/PublicPageShell';

const { Link } = ReactRouterDOM as any;

interface PodcastsPageProps {
  podcasts: PodcastEpisode[];
}

const PodcastsPage: React.FC<PodcastsPageProps> = ({ podcasts }) => {
  const sortedPodcasts = [...podcasts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <PublicPageShell
      eyebrow="Audio Archive & Sessions"
      title="Our Podcasts"
      subtitle="Listen to the latest episodes featuring insights, stories, and interviews from our school community."
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: 'Podcasts' },
      ]}
      heroTone="navy"
      heroAlign="center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {sortedPodcasts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-dashed border-[#C5A46D]/60">
            <Headphones className="w-12 h-12 text-[#C5A46D] mx-auto mb-4" aria-hidden="true" />
            <p className="font-serif-editorial text-xl font-bold text-[#2A3445]">No podcast episodes available yet.</p>
            <p className="text-[#252A32]/65 text-sm mt-1.5">Check back soon for new recordings from our community.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {sortedPodcasts.map(episode => (
              <article
                key={episode.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-[#2A3445]/12 border-t-4 border-t-[#C5A46D] overflow-hidden transition-all flex flex-col"
              >
                {episode.imageUrl ? (
                  <div className="aspect-video relative overflow-hidden bg-[#2A3445]">
                    <img
                      src={episode.imageUrl}
                      alt={episode.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/school/campus.jpg'; }}
                      className="w-full h-full object-cover"
                    />
                    {episode.isLiveConference && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#2A3445]/90 border border-[#C5A46D]/60 text-[#D3B683] text-[11px] font-bold uppercase tracking-wider">
                        <Radio className="w-3 h-3" aria-hidden="true" />
                        Live Session
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-[#2A3445] to-[#2A3445] flex items-center justify-center relative">
                    <PodcastIcon className="w-16 h-16 text-[#C5A46D]" />
                    {episode.isLiveConference && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#2A3445]/90 border border-[#C5A46D]/60 text-[#D3B683] text-[11px] font-bold uppercase tracking-wider">
                        <Radio className="w-3 h-3" aria-hidden="true" />
                        Live Session
                      </span>
                    )}
                  </div>
                )}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-center gap-3 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8C6D3B] font-tabular">
                      {formatDateForDisplay(episode.date)}
                    </span>
                    {episode.duration && (
                      <span className="text-xs font-semibold text-[#2A3445] bg-[#F8F6F0] border border-[#C5A46D]/45 px-2.5 py-0.5 rounded-md font-tabular">
                        {episode.duration}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif-editorial text-xl font-bold text-[#2A3445] mb-2 leading-snug">
                    {episode.title}
                  </h2>
                  <p className="text-[#252A32]/78 mb-6 flex-grow text-sm leading-relaxed line-clamp-3">
                    {episode.description}
                  </p>

                  {episode.isLiveConference && episode.meetingRoomId ? (
                    <div className="mt-auto pt-4 border-t border-[#2A3445]/10">
                      <Link
                        to={`/live-conference/${episode.meetingRoomId}`}
                        className="bg-[#C5A46D] hover:bg-[#D3B683] text-[#2A3445] w-full py-3 rounded-lg font-bold text-center transition-colors flex items-center justify-center gap-2 shadow-sm min-h-[44px]"
                      >
                        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2A3445] opacity-60"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2A3445]"></span>
                        </span>
                        Join Live Conference
                      </Link>
                    </div>
                  ) : episode.audioUrl ? (
                    <div className="mt-auto pt-4 border-t border-[#2A3445]/10">
                      {episode.audioUrl.includes('spotify') || episode.audioUrl.includes('soundcloud') ? (
                        <iframe
                          src={episode.audioUrl}
                          title={episode.title}
                          width="100%"
                          height="152"
                          frameBorder="0"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          className="rounded-lg"
                        ></iframe>
                      ) : (
                        <audio controls className="w-full h-10 rounded-lg" aria-label={`Play ${episode.title}`}>
                          <source src={episode.audioUrl} type="audio/mpeg" />
                          Your browser does not support the audio element.
                        </audio>
                      )}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </PublicPageShell>
  );
};

export default PodcastsPage;
