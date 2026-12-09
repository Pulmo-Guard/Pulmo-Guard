import { onBeforeUnmount, onMounted, ref } from 'vue';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

/**
 * Easter egg : le code Konami (↑↑↓↓←→←→BA) ou 5 clics rapides sur le logo du pied de page
 * ouvrent le mode respiration.
 */
export function useEasterEgg() {
  const active = ref(false);
  let pos = 0;
  let taps = 0;
  let tapTimer: ReturnType<typeof setTimeout> | undefined;

  function onKey(e: KeyboardEvent) {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
    if (pos === KONAMI.length) {
      pos = 0;
      active.value = true;
    }
  }

  function tapLogo() {
    taps += 1;
    clearTimeout(tapTimer);
    tapTimer = setTimeout(() => (taps = 0), 1500);
    if (taps >= 5) {
      taps = 0;
      active.value = true;
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKey);
    // Petit clin d'œil aux curieux qui ouvrent la console
    console.log(
      '%cPulmo-Guard%c  Psst… essayez ↑ ↑ ↓ ↓ ← → ← → B A',
      'font: 700 16px Outfit, sans-serif; color: #3a9679',
      'color: #134074',
    );
  });
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKey);
    clearTimeout(tapTimer);
  });

  return { active, tapLogo };
}
