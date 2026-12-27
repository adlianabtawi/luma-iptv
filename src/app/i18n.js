// Translations. English is the base language: t('English text') returns the text in the
// selected language, falling back to English. Placeholders: t('Hello {name}', { name: 'Adli' }).
import { SV } from './lang/sv';
import { AR } from './lang/ar';

export const LANGUAGES = [['en', 'English'], ['sv', 'Svenska'], ['ar', 'العربية']];

const DICTS = { sv: SV, ar: AR };
let lang = 'en';

export function setLang(code) {
  lang = (DICTS[code] || code === 'en') ? code : 'en';
  const root = document.documentElement;
  root.setAttribute('lang', lang);
  if (document.body) document.body.className = lang === 'ar' ? 'lang-ar' : '';
}

export function getLang() { return lang; }

// Read the saved language right away, so texts created when modules load are translated too
try {
  const saved = JSON.parse(localStorage.getItem('luma-iptv.settings') || '{}').lang;
  if (saved) setLang(saved);
} catch (e) { /* use English */ }

export function t(text, vars) {
  const d = DICTS[lang];
  let s = (d && d[text]) || text;
  if (vars) {
    s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? String(vars[k]) : m; });
  }
  return s;
}

// Day and month names for dates
const NAMES = {
  en: { days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
  sv: { days: ['sön', 'mån', 'tis', 'ons', 'tor', 'fre', 'lör'], months: ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'] },
  ar: { days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] }
};

export function dayName(i) { return (NAMES[lang] || NAMES.en).days[i]; }
export function monthName(i) { return (NAMES[lang] || NAMES.en).months[i]; }
