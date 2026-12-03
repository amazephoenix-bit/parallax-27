import Image from "next/image";
import { EVENT_CONFIG } from "@/data/event-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function Sponsors() {
  const { sponsors } = EVENT_CONFIG;
  const hasSponsors = sponsors.status !== "coming-soon" && sponsors.items.length > 0;

  return (
    <section
      id="sponsors"
      className="relative py-16 md:py-32"
      aria-labelledby="sponsors-heading"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            title={sponsors.headline}
            subtitle={
              hasSponsors
                ? "Proudly supported by our partners"
                : "Sponsor details will be updated soon"
            }
          />
        </AnimateOnScroll>

        {hasSponsors ? (
          <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
            {sponsors.items.map((sponsor, index) => (
              <AnimateOnScroll key={sponsor.name} delay={index * 150} variant="fade-up">
                <GlassCard className="p-8 text-center w-full sm:w-80" variant="accent">
                  <div className="mx-auto mb-6 flex items-center justify-center rounded-2xl bg-white/95 p-6">
                    <Image
                      src={sponsor.logo}
                      alt={sponsor.name}
                      width={220}
                      height={220}
                      className="h-36 w-auto object-contain"
                    />
                  </div>
                  <p className="text-[10px] tracking-[0.25em] text-[#38bdf8] uppercase mb-2">
                    {sponsor.tier}
                  </p>
                  <h3 className="text-lg font-display font-semibold text-white">
                    {sponsor.name}
                  </h3>
                </GlassCard>
              </AnimateOnScroll>
            ))}
          </div>
        ) : (
          <AnimateOnScroll variant="fade-up">
            <div className="max-w-2xl mx-auto">
              <GlassCard className="p-12 text-center" variant="subtle">
                <div className="text-4xl mb-6" aria-hidden="true">🤝</div>
                <h3 className="text-xl font-display font-semibold text-white mb-3">
                  Sponsors — Coming Soon
                </h3>
                <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
                  We are partnering with leading organizations to bring you the best
                  experience. Sponsor details will be announced shortly.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                  <span className="text-[10px] tracking-wider text-[#38bdf8] uppercase">
                    To Be Updated
                  </span>
                </div>
              </GlassCard>
            </div>
          </AnimateOnScroll>
        )}
      </div>
    </section>
  );
}
