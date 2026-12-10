"use client";

import { useState } from "react";
import { BOOK_A_CALL_URL, HIZMEDIA_EMAIL } from "@/lib/hizmedia";

// Hizmedia's floating card on every page of the pitch: the "adjust to your liking"
// note plus a "Book a call" button. Styled in Hizmedia's colours, not the client's,
// so it reads as a note from us rather than part of their site.
export default function FloatingCTA() {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2 font-sans print:hidden sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="note"
          className="relative w-[290px] max-w-full border border-[#0e7c86]/30 bg-[#f8f4ee] p-4 pr-9 text-[#1d2727] shadow-[0_18px_40px_-18px_rgba(29,39,39,0.45)]"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Minimise this note"
            className="absolute right-2 top-2 flex h-6 w-6 cursor-pointer items-center justify-center text-[#1d2727]/60 hover:text-[#1d2727]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0e7c86]">A note from Hizmedia</p>
          <p className="mt-1.5 text-[13px] leading-relaxed">
            Layout and design can be adjusted to your liking. Everything here is a working starting point.
          </p>
        </div>
      )}
      <a
        href={BOOK_A_CALL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setOpen(false)}
        className="inline-flex items-center gap-2 bg-[#0e7c86] px-5 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(14,124,134,0.7)] transition-colors duration-200 hover:bg-[#0b666e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e7c86]"
        title={`Book a call with Hizmedia (${HIZMEDIA_EMAIL})`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
          <rect x="3.5" y="5" width="17" height="15.5" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </svg>
        Book a call
      </a>
    </div>
  );
}
