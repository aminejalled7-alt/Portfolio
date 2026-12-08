import { GraduationCap, BookOpen, Calendar, MapPin } from 'lucide-react';
import { TimelineEvent } from '../types';

interface AcademicPageProps {
  timeline: TimelineEvent[];
}

export default function AcademicPage({ timeline }: AcademicPageProps) {
  return (
    <div className="space-y-8">
      {timeline.map((item, idx) => {
        const isCurrent = item.status === 'current';
        return (
          <article
            key={item.id}
            id={`academic-item-${item.id}`}
            className="p-6 sm:p-8 rounded-2xl bg-[#08080d] border border-white/10 hover:border-violet-500/40 transition-colors space-y-6"
          >
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-300 shrink-0">
                  {idx === 0 ? (
                    <GraduationCap className="w-6 h-6" />
                  ) : (
                    <BookOpen className="w-6 h-6" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400">
                    <span className="inline-flex items-center gap-1.5 text-violet-300">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="tabular-nums">{item.period}</span>
                    </span>
                    {isCurrent && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-violet-300 font-medium">Formation actuelle</span>
                      </>
                    )}
                    {item.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{item.location}</span>
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="text-sm font-mono text-neutral-300">
                    {item.institution}
                  </p>
                </div>
              </div>
            </div>

            {/* Description & Key Learnings */}
            <div className="space-y-4">
              <p className="text-neutral-200 text-sm sm:text-base leading-relaxed font-light">
                {item.description}
              </p>

              <ul className="space-y-2.5 text-sm text-neutral-300 font-light">
                {item.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Disciplines */}
            {item.tags && item.tags.length > 0 && (
              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-neutral-300 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
