import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Investor Relations | Partner with Guildmaster Aviation',
  description:
    'Explore investment opportunities with Guildmaster Aviation. Join us in shaping the future of high-performance, carbon fiber aerospace manufacturing.',
  path: '/investors',
});

export default function InvestorsPage() {
  return (
    <>
      {/* HERO */}
      <section className="w-full bg-bgBase pt-20 md:pt-24 lg:pt-28 border-b border-white/5">
        <div className="relative w-full aspect-[16/9] min-h-[240px] max-h-[78vh] flex items-center justify-center overflow-hidden bg-bgSec">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-fleet-sunset.png"
            className="absolute inset-0 w-full h-full object-cover object-[50%_42%]"
            alt="Guildmaster golden-black 2 seater and 4 seater aircraft fleet at sunset"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-[#050505]/85 z-10 pointer-events-none" />
          <div className="relative z-20 text-center flex flex-col items-center px-6 py-8 w-full">
            <h1 className="font-serif text-5xl md:text-7xl split-text mb-4 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">For Investors</h1>
            <h4 className="text-gold text-lg font-serif italic text-reveal drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">Guildmaster – The Art of the Aircraft</h4>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="pt-3 pb-8 md:py-20 bg-bgBase relative z-30">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12 text-reveal">
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            At Guildmaster, we are building more than aircraft—we are creating the future of personal and regional aviation. Guided by our philosophy, &ldquo;The Art of the Aircraft,&rdquo; we combine advanced engineering, innovative design, and precision manufacturing to develop next-generation 2-seater and 4-seater aircraft that meet the evolving demands of the global aviation industry.
          </p>
          <p className="text-muted text-md leading-relaxed mb-8">
            The aviation sector is witnessing a significant transformation, driven by increasing demand for pilot training, private aviation, air tourism, and efficient regional mobility solutions. This presents a substantial market opportunity for technologically advanced and cost-effective light aircraft.
          </p>
          <p className="text-muted text-md leading-relaxed mb-8">
            Guildmaster is strategically positioned to capitalize on this opportunity by developing aircraft that are safe, efficient, and built to international standards. Our focus on innovation, lightweight structures, advanced avionics, and superior engineering enables us to create products with strong global market potential.
          </p>
          <div className="glass p-12 rounded-sm border-l-4 border-gold my-16 group hover:bg-white/5 transition-colors">
            <h3 className="font-serif text-3xl mb-6 text-white group-hover:text-gold transition-colors">A Global Partnership</h3>
            <p className="text-muted text-md leading-relaxed">
              As an investor, you are not merely funding an aerospace company—you are partnering in a vision to establish India as a global hub for advanced aircraft manufacturing. Our scalable business model extends beyond aircraft production to include customization, maintenance services, training partnerships, and international distribution networks, creating multiple revenue streams and long-term growth opportunities.
            </p>
          </div>
          <p className="text-muted text-md leading-relaxed mb-8">
            We believe that every aircraft is a masterpiece of engineering and craftsmanship. This belief is embodied in our tagline, &ldquo;The Art of the Aircraft,&rdquo; and reflects our commitment to excellence, innovation, and the relentless pursuit of redefining modern aviation.
          </p>
          <h4 className="text-gold text-2xl font-serif italic mb-8 border-l-2 border-gold pl-6 mt-16">
            By investing in Guildmaster, you become part of a pioneering journey to shape the future of flight and participate in building a world-class aviation enterprise with global ambitions and transformative potential.
          </h4>
        </div>
      </section>
    </>
  );
}
