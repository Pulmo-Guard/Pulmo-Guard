<template>
  <div class="lang-switch" role="group" :aria-label="t.nav.language">
    <button
      v-for="l in langs"
      :key="l"
      type="button"
      :class="{ active: locale === l }"
      :aria-pressed="locale === l"
      :lang="l"
      @click="locale = l"
    >
      {{ l.toUpperCase() }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useI18n, type Locale } from 'src/i18n';

const { locale, t } = useI18n();
const langs: Locale[] = ['fr', 'en'];
</script>

<style scoped lang="scss">
.lang-switch {
  display: flex;
  padding: 3px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);

  button {
    padding: 4px 10px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    font: inherit;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--muted);
    opacity: 0.75;
    cursor: pointer;
    transition:
      background 0.2s,
      opacity 0.2s;

    &.active {
      background: var(--heading);
      color: var(--bg);
      opacity: 1;
    }

    &:hover:not(.active) {
      opacity: 1;
    }
  }
}
</style>
