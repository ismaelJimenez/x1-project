export default function CTABanner() {
  return (
    <div className="bg-[#080808] py-20 md:py-28 px-6 text-center">
      <p className="text-[15px] text-white/50 mb-4">
        The AI creative platform for image, video, and audio.
      </p>
      <h2 className="text-[clamp(36px,6vw,72px)] font-extrabold tracking-[-0.04em] text-white mb-8">
        Be Magnific.
      </h2>
      <a
        href="#"
        className="inline-block bg-white text-[#111] text-[15px] font-semibold py-3.5 px-7 rounded-[24px] no-underline hover:bg-white/90 transition-colors"
      >
        Start creating for free
      </a>
    </div>
  );
}
