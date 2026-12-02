import type {SupportedLang} from '../config/seo';
import type {TranslationDictionary} from './types';
import {ar} from './ar';
import {ary} from './ary';
import {en} from './en';
import {es} from './es';
import {fr} from './fr';
import {ro} from './ro';
import {zh} from './zh';

export const TRANSLATIONS: Record<SupportedLang, TranslationDictionary> = {
  es,
  en,
  ar,
  ary,
  ro,
  zh,
  fr,
};

export function getDictionary(lang: SupportedLang): TranslationDictionary {
  return TRANSLATIONS[lang] ?? es;
}
