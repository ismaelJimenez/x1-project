export default function AnnouncementBar() {
  return (
    <div className="bg-[#111] text-center py-2.5 px-4 text-[clamp(11px,2vw,13px)] font-medium text-white/85 flex items-center justify-center gap-1.5">
      <span>
        <strong className="text-white">New</strong> Magnific is here.
      </span>
      <span className="gradient-text font-bold">Explore →</span>
    </div>
  );
}
