interface QuoteBannerProps {
  quote: string;
}

export const QuoteBanner = ({ quote }: QuoteBannerProps) => {
  return (
    <section className="rounded-2xl border border-white/20 bg-white/10 p-5 text-white shadow-card backdrop-blur">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-200">Today&apos;s motivation</p>
      <h2 className="mt-2 text-lg font-semibold leading-relaxed sm:text-xl">“{quote}”</h2>
    </section>
  );
};
