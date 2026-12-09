<template>
  <q-btn
    flat
    round
    dense
    class="theme-toggle"
    :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
    :aria-label="$q.dark.isActive ? t.nav.themeToLight : t.nav.themeToDark"
    @click="toggle"
  >
    <q-tooltip>{{ $q.dark.isActive ? t.nav.themeToLight : t.nav.themeToDark }}</q-tooltip>
  </q-btn>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { THEME_KEY } from 'src/boot/theme';
import { useI18n } from 'src/i18n';

const $q = useQuasar();
const { t } = useI18n();

function toggle() {
  $q.dark.set(!$q.dark.isActive);
  try {
    localStorage.setItem(THEME_KEY, $q.dark.isActive ? 'dark' : 'light');
  } catch {
    // stockage indisponible : le choix vaut pour cette visite seulement
  }
}
</script>

<style scoped lang="scss">
.theme-toggle {
  color: var(--heading);
}
</style>
