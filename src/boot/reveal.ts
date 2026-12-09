import { defineBoot } from '#q-app/wrappers';
import type { Directive } from 'vue';

/** v-reveal : fait apparaître un élément quand il entre dans l'écran. v-reveal="0.1" ajoute un délai (s). */
const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal');
    if (binding.value) el.style.setProperty('--delay', `${binding.value}s`);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
  },
};

export default defineBoot(({ app }) => {
  app.directive('reveal', reveal);
});
