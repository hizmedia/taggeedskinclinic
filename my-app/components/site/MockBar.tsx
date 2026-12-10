import Link from "next/link";

// Thin strip above the mock so Karla can move between the new homepage and the proposal.
export default function MockBar({ label = "New homepage mock" }: { label?: string }) {
  return (
    <div className="bg-blush text-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2 sm:px-8 text-[12.5px]">
        <span>
          <b className="font-display font-bold">{label}</b> for Tagged Skin Clinic, built by Hizmedia. Booking stays on your Fresha.
        </span>
        <Link href="/market-research" className="font-display font-bold text-sage-deep underline underline-offset-2">
          Read the proposal and audit
        </Link>
      </div>
    </div>
  );
}
