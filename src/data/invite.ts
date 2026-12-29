export interface InviteEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  startIso: string;
  venue: string;
  address: string;
  mapUrl: string;
  note?: string;
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  caption: string;
  accent: string;
}

export interface InviteUiLabels {
  navFamily: string;
  navDate: string;
  navEvents: string;
  withDivider: string;
  saveTheDateTitle: string;
  countdownLead: string;
  countdownPassed: string;
  scratchLabel: string;
  swipeToScratch: string;
  clearedSuffix: string;
  scratchAgain: string;
  timelineSubheading: string;
  timelineHeading: string;
  viewOnMap: string;
  addToCalendar: string;
  thankYouTitle: string;
  warmlyWelcomedBy: string;
  shareOnWhatsApp: string;
  rsvpWhatsApp: string;
  callUs: string;
  madeWithLove: string;
  tapToOpen: string;
  coverCaption: string;
}

export const INVITE_DATA = {
  groom: 'Meet',
  bride: 'Jinal',
  monogram: 'JM',
  hashtag: '#JinalWedsMeet',
  city: 'Pulgaon, Maharashtra',
  countdownTargetIso: '2027-01-20T10:36:00+05:30',
  showStory: false,
  showRsvp: false,
  introLine:
    'With the blessings of our families, we joyfully invite you to celebrate the wedding of',
  groomFamilyText: 'Son of Mrs. Seema & Mr. Rajesh Gosar',
  brideFamilyText: 'Daughter of Mrs. Varshaben & Mr. Laherchand Karani',
  quote: 'Two souls, one heart, a lifetime of love.',
  story: [
    {
      id: 'chapter-1',
      year: 'Chapter I',
      title: 'First Glance',
      caption:
        'A warm conversation over evening chai that turned minutes into hours and strangers into kindred spirits.',
      accent: '01',
    },
    {
      id: 'chapter-2',
      year: 'Chapter II',
      title: 'Growing Together',
      caption:
        'Through seasons of laughter, quiet support, and shared dreams, every step brought us closer to home.',
      accent: '02',
    },
    {
      id: 'chapter-3',
      year: 'Chapter III',
      title: 'Forever Begins',
      caption:
        'Surrounded by the blessings of our elders and loved ones, we now step hand-in-hand into a lifetime together.',
      accent: '03',
    },
  ] as StoryChapter[],
  events: [
    ['haldi', 'Haldi Carnival', '19 Jan 2027', '1:00 PM', '19T13:00'],
    ['sangeet', 'Sangeet Sandhya', '19 Jan 2027', '7:00 PM', '19T19:00'],
    ['mandva', 'Mandva & Mata Puja', '20 Jan 2027', '6:00 AM', '20T06:00'],
    ['wedding', 'Baraat Welcome & Hast Melap', '20 Jan 2027', '9:00 AM · 10:36 AM', '20T09:00'],
    ['reception', 'Lunch & Reception', '20 Jan 2027', '12:00 – 4:00 PM', '20T12:00'],
  ].map(([id, name, date, time, at]) => ({
    id, name, date, time,
    startIso: `2027-01-${at}:00+05:30`,
    venue: 'Laxmi Celebration',
    address: 'Beside Petrol Pump, Arvi Road, Vallabh Nagar, Pulgaon, Maharashtra 442302',
    mapUrl: 'https://maps.google.com/?q=Laxmi+Celebration+Arvi+Road+Pulgaon',
  })) as InviteEvent[],
  closing: 'Your presence will be the most precious gift.',
  familyList: 'Karani & Gosar Families',
  footer: 'With love, Jinal & Meet',
  rsvpPhone: '91XXXXXXXXXX',
  ui: {
    navFamily: 'Family',
    navDate: 'Date',
    navEvents: 'Events',
    withDivider: 'WITH',
    saveTheDateTitle: 'Save the Date',
    countdownLead: 'Counting down the moments until the celebration begins!',
    countdownPassed: 'The celebration has begun!',
    scratchLabel: 'SCRATCH',
    swipeToScratch: 'Swipe to scratch',
    clearedSuffix: '% cleared',
    scratchAgain: 'Scratch Again',
    timelineSubheading: 'Timeline',
    timelineHeading: 'Wedding Events',
    viewOnMap: 'View on Map',
    addToCalendar: 'Add to Calendar',
    thankYouTitle: 'Thank You',
    warmlyWelcomedBy: 'Warmly Welcomed By',
    shareOnWhatsApp: 'Share on WhatsApp',
    rsvpWhatsApp: 'RSVP on WhatsApp',
    callUs: 'Call Us',
    madeWithLove: 'Made with love',
    tapToOpen: 'TAP TO OPEN',
    coverCaption: 'For the wedding of Jinal & Meet',
  } as InviteUiLabels,
};

export type InviteData = typeof INVITE_DATA;

const localEvents = (names: string[], dates: string[], times: string[], venue: string) =>
  INVITE_DATA.events.map((e, i) => ({
    ...e, name: names[i], date: dates[i < 2 ? 0 : 1], time: times[i], venue,
  }));

export const INVITE_DATA_HI: InviteData = {
  ...INVITE_DATA,
  groom: 'मीत',
  bride: 'जीनल',
  introLine: 'परिवार के आशीर्वाद से, हम आपको विवाह समारोह में सादर आमंत्रित करते हैं',
  groomFamilyText: 'श्रीमती सीमा एवं श्री राजेश गोसर के सुपुत्र',
  brideFamilyText: 'श्रीमती वर्षाबेन एवं श्री लहेरचंद काराणी की सुपुत्री',
  quote: 'दो दिल, एक बंधन, जीवन भर का साथ।',
  closing: 'आपकी उपस्थिति ही हमारा सौभाग्य है।',
  familyList: 'काराणी एवं गोसर परिवार',
  footer: 'सस्नेह, जीनल और मीत',
  events: localEvents(
    ['हल्दी कार्निवल', 'संगीत संध्या', 'मांडवा व माता पूजा', 'बारात स्वागत व हस्त मिलाप', 'भोजन व सत्कार समारोह'],
    ['19 जनवरी 2027', '20 जनवरी 2027'],
    ['दोपहर 1:00', 'शाम 7:00', 'सुबह 6:00', 'सुबह 9:00 · 10:36', 'दोपहर 12 से 4'],
    'लक्ष्मी सेलिब्रेशन, पुलगांव',
  ),
  ui: {
    ...INVITE_DATA.ui,
    navFamily: 'परिवार', navDate: 'तारीख', navEvents: 'कार्यक्रम',
    withDivider: 'संग', saveTheDateTitle: 'तारीख याद रखें',
    countdownLead: 'शुभ घड़ी का इंतज़ार है!', countdownPassed: 'समारोह शुरू हो गया है!',
    swipeToScratch: 'तारीख देखने के लिए स्क्रैच करें', clearedSuffix: '% पूरा', scratchAgain: 'फिर से देखें',
    timelineSubheading: 'शुभ अवसर', timelineHeading: 'मांगलिक कार्यक्रम',
    viewOnMap: 'नक्शा देखें', addToCalendar: 'कैलेंडर में जोड़ें',
    thankYouTitle: 'धन्यवाद', warmlyWelcomedBy: 'दर्शनाभिलाषी',
    shareOnWhatsApp: 'WhatsApp पर भेजें', madeWithLove: 'प्रेम से निर्मित',
    tapToOpen: 'खोलने के लिए टैप करें', coverCaption: 'जीनल और मीत के विवाह का निमंत्रण',
  },
};

export const INVITE_DATA_GU: InviteData = {
  ...INVITE_DATA,
  groom: 'મીત',
  bride: 'જીનલ',
  introLine: 'પરિવારના આશીર્વાદથી, અમે આપને લગ્ન પ્રસંગે સાદર આમંત્રિત કરીએ છીએ',
  groomFamilyText: 'શ્રીમતી સીમા અને શ્રી રાજેશ ગોસરના સુપુત્ર',
  brideFamilyText: 'શ્રીમતી વર્ષાબેન અને શ્રી લહેરચંદ કારાણીની સુપુત્રી',
  quote: 'બે હૈયાં, એક બંધન, જીવનભરનો સાથ.',
  closing: 'આપની ઉપસ્થિતિ એ જ અમારું સૌભાગ્ય છે.',
  familyList: 'કારાણી અને ગોસર પરિવાર',
  footer: 'સ્નેહ સાથે, જીનલ અને મીત',
  events: localEvents(
    ['હલ્દી કાર્નિવલ', 'સંગીત સંધ્યા', 'માંડવા અને માતા પૂજા', 'જાનનું સ્વાગત અને હસ્ત મેળાપ', 'ભોજન અને સત્કાર સમારોહ'],
    ['19 જાન્યુઆરી 2027', '20 જાન્યુઆરી 2027'],
    ['બપોરે 1:00', 'સાંજે 7:00', 'સવારે 6:00', 'સવારે 9:00 · 10:36', 'બપોરે 12 થી 4'],
    'લક્ષ્મી સેલિબ્રેશન, પુલગામ',
  ),
  ui: {
    ...INVITE_DATA.ui,
    navFamily: 'પરિવાર', navDate: 'તારીખ', navEvents: 'કાર્યક્રમ',
    withDivider: 'સંગ', saveTheDateTitle: 'તારીખ યાદ રાખો',
    countdownLead: 'શુભ ઘડીની આતુરતાથી રાહ!', countdownPassed: 'પ્રસંગ શરૂ થઈ ગયો છે!',
    swipeToScratch: 'તારીખ જોવા સ્ક્રેચ કરો', clearedSuffix: '% પૂર્ણ', scratchAgain: 'ફરી જુઓ',
    timelineSubheading: 'શુભ પ્રસંગ', timelineHeading: 'માંગલિક કાર્યક્રમ',
    viewOnMap: 'નકશો જુઓ', addToCalendar: 'કેલેન્ડરમાં ઉમેરો',
    thankYouTitle: 'આભાર', warmlyWelcomedBy: 'દર્શનાભિલાષી',
    shareOnWhatsApp: 'WhatsApp પર મોકલો', madeWithLove: 'પ્રેમથી બનાવેલ',
    tapToOpen: 'ખોલવા માટે ટૅપ કરો', coverCaption: 'જીનલ અને મીતના લગ્નનું આમંત્રણ',
  },
};

export function getWeddingDateParts(iso: string = INVITE_DATA.countdownTargetIso) {
  const d = new Date(iso);
  const parts = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).formatToParts(d);

  const day = parts.find((p) => p.type === 'day')?.value ?? '20';
  const month = parts.find((p) => p.type === 'month')?.value ?? '02';
  const year = parts.find((p) => p.type === 'year')?.value ?? '2027';
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  }).format(d);

  const dotDate = `${day}.${month}.${year}`;
  return {
    dotDate,
    weekday,
    fullLabel: `${dotDate} (${weekday})`,
  };
}
