import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'hi' | 'mr'

const dict: Record<Lang, Record<string, string>> = {
  en: {
    'nav.home': 'Home', 'nav.report': 'Report', 'nav.track': 'Track', 'nav.complaints': 'My complaints',
    'nav.how': 'How it works', 'nav.about': 'About', 'nav.dashboard': ' dashboards',
    'nav.public': 'Ward dashboard', 'nav.officer': 'Officer', 'nav.admin': 'Admin', 'nav.reportCta': 'Report a complaint',
    'hero.kicker': 'Voice-first civic complaints', 'hero.title1': 'Speak up.', 'hero.title2': 'We listen.',
    'hero.sub': 'Speak in Hindi, Marathi or Hinglish. We hear the problem, find the ward, route it to the right department — and stay on it until it is fixed.',
    'hero.tap': 'Tap and speak', 'hero.scroll': 'Scroll to see it work', 'hero.demo': 'Watch a demo',
    'common.language': 'Language', 'common.search': 'Search', 'common.loading': 'Loading…', 'common.back': 'Back',
    'report.title': 'Tell us what is wrong', 'report.sub': 'One question at a time. Take your time — Hindi, Marathi or Hinglish all work.',
    'report.listen': 'Listening…', 'report.start': 'Tap to speak', 'report.stop': 'Stop', 'report.type': 'Type instead',
    'report.next': 'Continue', 'report.save': 'Create ticket', 'report.retry': 'Try again',
    'status.OPEN': 'Open', 'status.ASSIGNED': 'Assigned', 'status.IN_PROGRESS': 'In progress', 'status.ESCALATED': 'Escalated', 'status.RESOLVED': 'Resolved',
  },
  hi: {
    'nav.home': 'होम', 'nav.report': 'शिकायत करें', 'nav.track': 'ट्रैक करें', 'nav.complaints': 'मेरी शिकायतें',
    'nav.how': 'कैसे काम करता है', 'nav.about': 'हमारे बारे में', 'nav.public': 'वार्ड डैशबोर्ड', 'nav.officer': 'अधिकारी', 'nav.admin': 'एडमिन', 'nav.reportCta': 'शिकायत दर्ज करें',
    'hero.kicker': 'आवाज़-पहली नागरिक शिकायत', 'hero.title1': 'बोलो।', 'hero.title2': 'शिकायत सुनो।',
    'hero.sub': 'हिंदी, मराठी या हिंग्लिश में बोलें। हम समस्या सुनते हैं, वार्ड खोजते हैं, सही विभाग को भेजते हैं — और तब तक पीछा करते हैं जब तक ठीक न हो जाए।',
    'hero.tap': 'बोलने के लिए टैप करें', 'hero.scroll': 'कैसे काम करता है देखें', 'hero.demo': 'डेमो देखें',
    'common.language': 'भाषा', 'common.search': 'खोजें', 'common.loading': 'लोड हो रहा है…', 'common.back': 'वापस',
    'report.title': 'बताइए क्या समस्या है', 'report.sub': 'एक समय में एक सवाल। हिंदी, मराठी या हिंग्लिश — सब चलता है।',
    'report.listen': 'सुन रहे हैं…', 'report.start': 'बोलने के लिए टैप करें', 'report.stop': 'रोकें', 'report.type': 'टाइप करें',
    'report.next': 'आगे बढ़ें', 'report.save': 'टिकट बनाएं', 'report.retry': 'फिर कोशिश करें',
    'status.OPEN': 'खुला', 'status.ASSIGNED': 'सौंपा गया', 'status.IN_PROGRESS': 'काम जारी', 'status.ESCALATED': 'एस्केलेटेड', 'status.RESOLVED': 'हल',
  },
  mr: {
    'nav.home': 'मुख्यपृष्ठ', 'nav.report': 'तक्रार करा', 'nav.track': 'ट्रॅक करा', 'nav.complaints': 'माझ्या तक्रारी',
    'nav.how': 'कसे काम करते', 'nav.about': 'आम्हाबद्दल', 'nav.public': 'वॉर्ड डॅशबोर्ड', 'nav.officer': 'अधिकारी', 'nav.admin': 'प्रशासक', 'nav.reportCta': 'तक्रार नोंदवा',
    'hero.kicker': 'आवाज-प्रथम नागरी तक्रार', 'hero.title1': 'बोला.', 'hero.title2': 'तक्रार ऐका.',
    'hero.sub': 'हिंदी, मराठी किंवा हिंग्लिश मध्ये बोला. आम्ही समस्या ऐकतो, वॉर्ड शोधतो, योग्य विभागाकडे पाठवतो — आणि ती दुरुस्त होईपर्यंत पाठलाग करतो.',
    'hero.tap': 'बोलण्यासाठी टॅप करा', 'hero.scroll': 'कसे काम करते ते पहा', 'hero.demo': 'डेमो पहा',
    'common.language': 'भाषा', 'common.search': 'शोधा', 'common.loading': 'लोड होत आहे…', 'common.back': 'मागे',
    'report.title': 'काय समस्या आहे ते सांगा', 'report.sub': 'एक वेळी एक प्रश्न. हिंदी, मराठी किंवा हिंग्लिश — सर्व चालते.',
    'report.listen': 'ऐकत आहे…', 'report.start': 'बोलण्यासाठी टॅप करा', 'report.stop': 'थांबवा', 'report.type': 'टाइप करा',
    'report.next': 'पुढे', 'report.save': 'तिकीट तयार करा', 'report.retry': 'पुन्हा प्रयत्न करा',
    'status.OPEN': 'खुले', 'status.ASSIGNED': 'नेमलेले', 'status.IN_PROGRESS': 'काम सुरू', 'status.ESCALATED': 'वाढवलेले', 'status.RESOLVED': 'सोडवलेले',
  },
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string }
const LanguageContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: (k) => k })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem('ss-lang') as Lang) || 'en')
  useEffect(() => {
    localStorage.setItem('ss-lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dataset.lang = lang
  }, [lang])
  const value = useMemo<Ctx>(() => ({
    lang,
    setLang: setLangState,
    t: (key) => dict[lang][key] ?? dict.en[key] ?? key,
  }), [lang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLang = () => useContext(LanguageContext)

export const speechLocale: Record<Lang, string> = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' }
