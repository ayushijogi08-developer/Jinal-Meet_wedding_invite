import { useEffect, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useInviteLang } from '../data/useInvite';

const OPTIONS = [['en', 'English'], ['hi', 'हिन्दी'], ['gu', 'ગુજરાતી']] as const;

export function LanguagePicker() {
  const { lang, setLang } = useInviteLang();
  const [hint, setHint] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setHint(false), 3000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto h-0 w-full max-w-[430px]">
      <div className="pointer-events-auto absolute right-3 top-[calc(env(safe-area-inset-top,0px)+12px)] flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
          {hint && !open && (
            <span className="animate-pulse rounded-full border border-gold/70 bg-cream/95 px-3 py-1.5 text-xs font-bold text-brown shadow-md">
              Language · भाषा · ભાષા →
            </span>
          )}
          <button
            type="button"
            onClick={() => { setOpen(!open); setHint(false); }}
            aria-label="Choose language"
            aria-expanded={open}
            className="flex h-10 items-center gap-1.5 rounded-full border border-gold/70 bg-cream/90 px-3 text-brown shadow-[0_2px_10px_rgba(140,101,24,0.25)] backdrop-blur-sm"
          >
            <Globe className="h-5 w-5 text-[#A8801F]" strokeWidth={1.6} />
            <span className="text-sm font-bold tracking-wide">{{ en: 'EN', hi: 'हिं', gu: 'ગુ' }[lang]}</span>
            <ChevronDown className={`h-3.5 w-3.5 text-[#A8801F] transition ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {open && (
          <div className="flex w-36 flex-col overflow-hidden rounded-2xl border border-gold bg-cream shadow-lg">
            {OPTIONS.map(([code, label]) => (
              <button
                key={code}
                type="button"
                onClick={() => { setLang(code); setOpen(false); }}
                className={`h-11 text-base font-bold ${lang === code ? 'bg-blush/50 text-brown' : 'text-brown'}`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
