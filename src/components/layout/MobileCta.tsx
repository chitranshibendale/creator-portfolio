import { contactUrl } from '@/lib/links'

/** Sticky thumb-reach CTA shown on small screens only. */
export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:hidden">
      <a
        href={contactUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-flame text-base font-bold text-ink shadow-[0_10px_40px_-10px] shadow-flame/60 active:scale-[0.98]"
      >
        <span className="relative flex size-2.5" aria-hidden>
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink/60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-ink" />
        </span>
        Open for brand collabs
      </a>
    </div>
  )
}
