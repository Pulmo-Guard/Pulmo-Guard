<template>
  <q-dialog v-model="open" maximized transition-show="fade" transition-hide="fade">
    <div class="breathe" @click.self="open = false">
      <q-btn
        class="close"
        flat
        round
        icon="close"
        color="white"
        :aria-label="t.breathe.close"
        @click="open = false"
      />

      <p class="eyebrow">Easter egg</p>
      <h2>{{ t.breathe.title }}</h2>
      <p class="subtitle">{{ t.breathe.subtitle }}</p>

      <div :class="['orb', phase]" :style="{ '--c': color }">
        <div class="ring" />
        <div class="core">
          <img :src="logo" alt="" width="72" height="72" />
        </div>
      </div>

      <p class="phase" aria-live="polite">
        {{ phase === 'in' ? t.breathe.inhale : t.breathe.exhale }}
      </p>
      <p class="count">{{ fill(t.breathe.cycles, { n: cycles }) }}</p>
      <p class="hint gt-sm">{{ t.breathe.hint }}</p>
    </div>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import logo from 'assets/logo.png';
import { fill, useI18n } from 'src/i18n';

const open = defineModel<boolean>({ required: true });
const { t } = useI18n();

const PHASE_MS = 5000; // cohérence cardiaque : 6 respirations par minute
const LEDS = ['#34be8c', '#f0962a', '#d63447'];

const phase = ref<'in' | 'out'>('in');
const cycles = ref(0);
// Le voyant passe du rouge au vert au fil des respirations : l'air (et vous) se détend
const color = computed(() => LEDS[Math.max(0, 2 - cycles.value)]!);

let timer: ReturnType<typeof setInterval> | undefined;

watch(open, (isOpen) => {
  clearInterval(timer);
  if (!isOpen) return;
  // On part de « expiré » puis on lance l'inspiration juste après, pour que l'animation joue
  phase.value = 'out';
  cycles.value = 0;
  setTimeout(() => (phase.value = 'in'), 60);
  timer = setInterval(() => {
    if (phase.value === 'out') cycles.value += 1;
    phase.value = phase.value === 'in' ? 'out' : 'in';
  }, PHASE_MS);
});

onBeforeUnmount(() => clearInterval(timer));
</script>

<style scoped lang="scss">
.breathe {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  padding: 40px 24px;
  text-align: center;
  color: var(--sky);
  background:
    radial-gradient(circle at 50% 55%, rgba(58, 150, 121, 0.25), transparent 60%), var(--navy);

  h2 {
    color: #fff;
    font-size: clamp(1.6rem, 3.6vw, 2.4rem);
    font-weight: 600;
  }

  .eyebrow {
    margin: 0 0 8px;
    color: var(--green);
  }
}

.close {
  position: absolute;
  top: 18px;
  right: 18px;
}

.subtitle {
  margin: 8px 0 48px;
}

.orb {
  position: relative;
  display: grid;
  place-items: center;
  width: 260px;
  height: 260px;

  .ring,
  .core {
    position: absolute;
    border-radius: 50%;
    transition:
      transform 5s ease-in-out,
      background 1.5s ease,
      box-shadow 1.5s ease;
  }

  .ring {
    inset: 0;
    background: color-mix(in srgb, var(--c) 18%, transparent);
    box-shadow: 0 0 80px 10px color-mix(in srgb, var(--c) 35%, transparent);
    transform: scale(0.55);
  }

  .core {
    display: grid;
    place-items: center;
    width: 120px;
    height: 120px;
    background: var(--mint);
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--c) 60%, transparent);
  }

  &.in .ring {
    transform: scale(1);
  }

  &.in .core {
    transform: scale(1.12);
  }

  @media (prefers-reduced-motion: reduce) {
    .ring,
    .core {
      transition: none;
    }
  }
}

.phase {
  margin: 40px 0 4px;
  font-family: var(--font-heading);
  font-size: 1.8rem;
  font-weight: 600;
  color: #fff;
}

.count {
  margin: 0;
  opacity: 0.8;
}

.hint {
  position: absolute;
  bottom: 20px;
  margin: 0;
  font-size: 0.85rem;
  opacity: 0.5;
}
</style>
