<template>
  <section id="accueil" class="hero">
    <div class="container hero-grid">
      <div class="hero-text">
        <span v-reveal class="eyebrow">{{ t.hero.eyebrow }}</span>
        <h1 v-reveal="0.08">
          {{ t.hero.title }}<em>{{ t.hero.titleEm }}</em>
        </h1>
        <p v-reveal="0.16" class="lead">{{ t.hero.lead }}</p>
        <div v-reveal="0.24" class="hero-actions">
          <q-btn
            class="btn-pill"
            color="secondary"
            unelevated
            no-caps
            size="lg"
            :label="t.hero.ctaPrimary"
            icon-right="arrow_forward"
            @click="go('contact')"
          />
          <q-btn
            class="btn-pill"
            :color="$q.dark.isActive ? 'white' : 'dark'"
            outline
            no-caps
            size="lg"
            :label="t.hero.ctaSecondary"
            @click="go('fonctionnement')"
          />
        </div>
        <p v-reveal="0.32" class="hero-trust">
          <q-icon name="verified" size="18px" /> {{ t.hero.trust }}
        </p>
      </div>

      <div v-reveal="0.15" class="hero-visual">
        <div class="glow" :style="{ '--glow': current.color }" />
        <transition name="swap" mode="out-in">
          <img
            :key="current.id"
            :src="current.img"
            :alt="fill(t.hero.deviceAlt, { state: t.states[current.id].toLowerCase() })"
            class="device"
            width="690"
            height="658"
          />
        </transition>

        <transition name="pop">
          <div v-if="current.id === 'red'" class="notif" role="status">
            <img :src="logo" alt="" width="36" height="36" />
            <div>
              <strong>{{ t.hero.notifTitle }}</strong>
              <span>{{ t.hero.notifText }}</span>
            </div>
          </div>
        </transition>

        <div class="states" role="tablist" :aria-label="t.hero.statesLabel">
          <button
            v-for="s in states"
            :key="s.id"
            role="tab"
            :aria-selected="s.id === state"
            :class="['state', { active: s.id === state }]"
            :style="{ '--c': s.color }"
            @click="select(s.id)"
          >
            <span class="dot" />{{ t.states[s.id] }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import green from 'assets/device-green.webp';
import orange from 'assets/device-orange.webp';
import red from 'assets/device-red.webp';
import logo from 'assets/logo.png';
import { useScrollTo } from 'src/composables/useScrollTo';
import { fill, useI18n } from 'src/i18n';

type StateId = 'green' | 'orange' | 'red';

const states = [
  { id: 'green', color: '#34be8c', img: green },
  { id: 'orange', color: '#f0962a', img: orange },
  { id: 'red', color: '#d63447', img: red },
] as const;

const { t } = useI18n();
const go = useScrollTo();
const state = ref<StateId>('green');
const current = computed(() => states.find((s) => s.id === state.value) ?? states[0]);

// Fait défiler les états tout seul jusqu'à ce que le visiteur clique
let timer: ReturnType<typeof setInterval> | undefined;
function select(id: StateId) {
  state.value = id;
  clearInterval(timer);
}
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  timer = setInterval(() => {
    const i = states.findIndex((s) => s.id === state.value);
    state.value = states[(i + 1) % states.length]!.id;
  }, 3200);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<style scoped lang="scss">
.hero {
  position: relative;
  overflow: hidden;
  padding: 150px 0 110px;
  background:
    radial-gradient(circle at 1px 1px, var(--dots) 1px, transparent 0) 0 0 / 26px 26px,
    linear-gradient(180deg, var(--bg-soft) 0%, var(--bg) 100%);

  @media (max-width: 1023px) {
    padding: 120px 0 80px;
  }
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  align-items: center;
  gap: 48px;

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
    gap: 56px;
  }
}

h1 {
  font-size: clamp(2.5rem, 5.4vw, 4rem);
  line-height: 1.06;
  font-weight: 700;

  em {
    font-style: normal;
    color: var(--accent);
  }
}

.lead {
  max-width: 520px;
  margin: 24px 0 36px;
  font-size: 1.15rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.hero-trust {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 36px 0 0;
  font-size: 0.9rem;
  color: var(--muted);
  opacity: 0.8;
}

.hero-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 460px;
}

.glow {
  position: absolute;
  width: 78%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--glow) 32%, transparent) 0%,
    transparent 65%
  );
  transition: background 0.6s ease;
}

.device {
  position: relative;
  width: min(440px, 82%);
  height: auto;
  filter: drop-shadow(0 30px 40px rgba(11, 37, 69, 0.22));
}

.notif {
  position: absolute;
  top: 6%;
  right: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-radius: 18px;
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  font-size: 0.88rem;
  line-height: 1.35;

  strong {
    display: block;
    color: var(--heading);
  }
}

.states {
  position: relative;
  display: flex;
  gap: 6px;
  margin-top: 8px;
  padding: 6px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
}

.state {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--muted);
  cursor: pointer;
  transition: background 0.2s;

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--c);
  }

  &.active {
    background: var(--accent-soft);
    color: var(--heading);
    font-weight: 600;
  }
}

.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
  transform: scale(0.97);
}

.pop-enter-active,
.pop-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
