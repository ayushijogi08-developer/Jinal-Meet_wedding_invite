import { motion } from 'framer-motion';
import { useInvite } from '../data/useInvite';
import { ASSETS } from '../data/assets';

export function CouplePhoto() {
  const INVITE_DATA = useInvite();

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-12 pt-[17svh] pb-12 text-center">
      <img src="/images/couple-mandap.webp" loading="lazy" decoding="async" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 flex w-full flex-col items-center"
      >
        <div className="flex -translate-x-3 flex-col items-center font-script text-4xl">
          <span className="gold-foil-deep px-3 leading-[1.5]">{INVITE_DATA.bride}</span>
          <span className="gold-foil-deep px-2 text-2xl leading-[1.3]">&amp;</span>
          <span className="gold-foil-deep px-3 leading-[1.5]">{INVITE_DATA.groom}</span>
        </div>

        <img
          src={ASSETS.couplePhoto}
          loading="lazy"
          decoding="async"
          alt={`${INVITE_DATA.groom} and ${INVITE_DATA.bride}`}
          className="aspect-square w-full max-w-[320px] -my-4 scale-110 object-cover"
          style={{
            maskImage: 'radial-gradient(closest-side, #000 70%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(closest-side, #000 70%, transparent 100%)',
          }}
        />

        <p className="mt-4 -translate-y-6 max-w-[280px] text-lg italic leading-relaxed text-brown">
          {INVITE_DATA.quote}
        </p>
        <p className="mt-1 -translate-y-6 text-base text-brown">{INVITE_DATA.hashtag}</p>
      </motion.div>
    </section>
  );
}
