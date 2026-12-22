import React, { useState } from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { SITE } from '../data/siteContent';

const EMBED_URL = `${SITE.bookingUrl}?embed=true&layout=month_view&theme=light`;

export const BookingEmbed: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="space-y-4">
      <div className="relative w-full rounded-[24px] bg-white border border-white/15 overflow-hidden shadow-inner">
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white text-[#0E1E3A] p-6 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#8FD3FF] flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#0E1E3A]" />
            </div>
            <p className="text-sm font-semibold">Loading available times...</p>
          </div>
        )}

        <iframe
          src={EMBED_URL}
          title={`Schedule a free audit call with ${SITE.businessName}`}
          loading="eager"
          onLoad={() => setLoaded(true)}
          className="relative w-full min-h-[680px] sm:min-h-[640px] border-0 block bg-white"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-1">
        <p className="text-xs sm:text-sm text-[#F2F5FA]/75">
          Pick any open slot above for your free 1:1 call.
        </p>
        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F2F5FA] underline underline-offset-4 decoration-[#F2F5FA]/40 hover:decoration-[#F2F5FA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3FF] rounded"
        >
          <span>Open calendar in a new tab</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
