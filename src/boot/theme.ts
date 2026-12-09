import { defineBoot } from '#q-app/wrappers';
import { Dark } from 'quasar';

export const THEME_KEY = 'pulmo-guard-theme';

/** Thème clair par défaut ; sombre seulement si le visiteur l'a choisi lors d'une visite précédente. */
export default defineBoot(() => {
  try {
    Dark.set(localStorage.getItem(THEME_KEY) === 'dark');
  } catch {
    // stockage indisponible : on reste en clair
    Dark.set(false);
  }
});
