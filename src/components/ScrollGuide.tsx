import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useInviteLang } from '../data/useInvite';

const TEXT = { en: 'Scroll down', hi: 'नीचे स्क्रॉल करें', gu: 'નીચે સ્ક્રોલ કરો' };

export function ScrollGuide() {
  const { lang } = useInviteLang();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY < 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 mx-auto flex w-full max-w-[430px] justify-start pl-3">
      <motion.a
        href="#family"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 4 }, y: { duration: 1.4, repeat: Infinity } }}
        className="pointer-events-auto flex flex-col items-center rounded-full border border-gold/70 bg-cream/90 px-3 py-1 text-brown shadow-md"
      >
        <span className="text-[10px] font-bold">{TEXT[lang]}</span>
        <ChevronDown className="h-4 w-4 text-[#A8801F]" />
      </motion.a>
    </div>
  );
}
