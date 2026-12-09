import { computed, ref, watch } from 'vue';
import fr from './fr';
import en from './en';

export type Locale = 'fr' | 'en';

const messages = { fr, en } as const;
const STORAGE_KEY = 'pulmo-guard-lang';

/** 1re visite : langue du navigateur (français par défaut), ensuite le choix mémorisé. */
function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // stockage indisponible (navigation privée stricte) : on ignore
  }
  const nav = navigator.languages?.[0] ?? navigator.language ?? 'fr';
  return nav.toLowerCase().startsWith('fr')
    ? 'fr'
    : nav.toLowerCase().startsWith('en')
      ? 'en'
      : 'fr';
}

const locale = ref<Locale>(initialLocale());
const t = computed(() => messages[locale.value]);

watch(
  locale,
  (l) => {
    document.documentElement.lang = l;
    document.title = messages[l].meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // idem
    }
  },
  { immediate: true },
);

/** Remplace les {clés} d'un texte : fill('Cycles : {n}', { n: 3 }) */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}

export function useI18n() {
  return { locale, t, messages };
}
