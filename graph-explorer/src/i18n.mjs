import m0 from './locales/en.json' with { type: 'json' };
import m1 from './locales/zh-Hans.json' with { type: 'json' };
import m2 from './locales/zh-Hant.json' with { type: 'json' };
import m3 from './locales/ja.json' with { type: 'json' };
import m4 from './locales/ko.json' with { type: 'json' };
import m5 from './locales/vi.json' with { type: 'json' };
import m6 from './locales/ar.json' with { type: 'json' };
import m7 from './locales/es.json' with { type: 'json' };
import m8 from './locales/fr.json' with { type: 'json' };
import m9 from './locales/de.json' with { type: 'json' };
import m10 from './locales/ru.json' with { type: 'json' };

export const locales = {
  en: 'English', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文', ja: '日本語', ko: '한국어',
  vi: 'Tiếng Việt', ar: 'العربية', es: 'Español', fr: 'Français', de: 'Deutsch', ru: 'Русский',
};
export const catalogs = { 'en': m0, 'zh-Hans': m1, 'zh-Hant': m2, 'ja': m3, 'ko': m4, 'vi': m5, 'ar': m6, 'es': m7, 'fr': m8, 'de': m9, 'ru': m10 };
export const preferenceKey = 'lkt.atlas.uiLocale';

// Translate known schema vocabulary for display, never as a lookup or export identifier.
const schema = {
  word: 'wordForm', term: 'wordForm', root: 'rootForm', meaning: 'meaningForm', translation: 'translationForm',
  'historical-form': 'historicalForm', 'history-event': 'event', 'grammar-analysis': 'grammar',
  'content-item': 'content', pronunciation: 'sound', free: 'freeForm', morpheme: 'morpheme',
  unknown: 'unknown', prefix: 'prefix', suffix: 'suffix', kana: 'kana', pinyin: 'pinyin',
  sentence: 'sentence', noun: 'noun', verb: 'verb', adjective: 'adjective', numeral: 'numeral',
  preposition: 'preposition', conjunction: 'conjunction', answer: 'answer', question: 'question',
  book: 'book', model: 'model', reviewed: 'reviewed',
  'has-component': 'hasComponent', 'has-meaning': 'hasMeaning', 'has-pronunciation': 'hasSound',
  'translated-from': 'translatedFrom', 'has-translation': 'hasTranslation', 'renders-as': 'rendersAs',
  'shares-component': 'sharesComponent', 'developed-into': 'developedInto', 'developed-toward': 'developedToward',
  'explains-component': 'explainsComponent', 'has-origin-event': 'hasOriginEvent', 'has-history': 'hasHistory',
  'has-grammar': 'hasGrammar', 'derived-from': 'derivedFrom', 'reviewed-translation': 'reviewedTranslation',
  'contains-investigation-term': 'containsTerm', 'allomorph-of': 'allomorph', 'opposed-to': 'opposed',
  'historical-form-of': 'formOf',
};
export const schemaKey = value => Object.hasOwn(schema, value) ? schema[value] : null;

export function matchLocale(tag) {
  if (!tag) return null;
  try {
    const l = new Intl.Locale(tag);
    if (l.language === 'zh') return l.maximize().script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
    return Object.hasOwn(locales, l.language) ? l.language : null;
  } catch { return null; }
}

export function chooseLocale(...preferences) {
  return preferences.map(matchLocale).find(Boolean) || 'en';
}

export function translator(locale) {
  const numbers = new Intl.NumberFormat(locale);
  const names = new Intl.DisplayNames([locale], { type: 'language', fallback: 'none' });
  return {
    text(key, vars = {}) {
      const template = catalogs[locale][key];
      if (typeof template !== 'string') throw new Error('Unknown atlas message: ' + key);
      return template.replace(/\{(\w+)\}/g, (_, name) =>
        typeof vars[name] === 'number' ? numbers.format(vars[name]) : String(vars[name] ?? ''));
    },
    languageName(code) {
      try { return names.of(code) || code; } catch { return code; }
    },
    date(value) { return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(value)); },
  };
}
