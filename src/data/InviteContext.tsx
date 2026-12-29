import { useEffect, useState, type ReactNode } from 'react';
import { INVITE_DATA, INVITE_DATA_HI, INVITE_DATA_GU } from './invite';
import { InviteContext, type InviteLang } from './useInvite';

export function InviteProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<InviteLang>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const data = { en: INVITE_DATA, hi: INVITE_DATA_HI, gu: INVITE_DATA_GU }[lang];

  return (
    <InviteContext.Provider value={{ data, lang, setLang }}>
      {children}
    </InviteContext.Provider>
  );
}
