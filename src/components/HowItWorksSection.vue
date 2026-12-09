<template>
  <section id="fonctionnement" class="section section--mint">
    <div class="container">
      <div v-reveal class="section-head section-head--center">
        <span class="eyebrow">{{ t.how.eyebrow }}</span>
        <h2>{{ t.how.title }}</h2>
        <p>{{ t.how.intro }}</p>
      </div>

      <ol class="steps">
        <li v-for="(step, i) in t.how.steps" :key="i" v-reveal="i * 0.1" class="step card">
          <span class="num">0{{ i + 1 }}</span>
          <div class="icon-bubble"><q-icon :name="icons[i]" /></div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>

      <div v-reveal class="led-strip">
        <img :src="trio" :alt="t.how.trioAlt" width="1600" height="434" />
        <ul>
          <li v-for="led in leds" :key="led.id" :style="{ '--c': led.color }">
            <span class="dot" />
            <div>
              <strong>{{ t.states[led.id] }}</strong>
              <span>{{ t.how.leds[led.id] }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import trio from 'assets/pulmo-guard-trio.webp';
import { useI18n } from 'src/i18n';

const { t } = useI18n();
const icons = ['sensors', 'lightbulb', 'notifications_active', 'air'];
const leds = [
  { id: 'green', color: '#34be8c' },
  { id: 'orange', color: '#f0962a' },
  { id: 'red', color: '#d63447' },
] as const;
</script>

<style scoped lang="scss">
.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: 1023px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 599px) {
    grid-template-columns: 1fr;
  }
}

.step {
  position: relative;

  .num {
    font-family: var(--font-heading);
    position: absolute;
    top: 28px;
    right: 28px;
    font-weight: 700;
    color: var(--sky);
  }
}

.led-strip {
  margin-top: 64px;
  padding: 40px;
  border-radius: 28px;
  background: var(--surface);
  border: 1px solid var(--line);

  img {
    display: block;
    width: 100%;
    max-width: 880px;
    height: auto;
    margin: 0 auto 32px;
  }

  ul {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin: 0;
    padding: 0;
    list-style: none;

    @media (max-width: 767px) {
      grid-template-columns: 1fr;
    }
  }

  li {
    display: flex;
    gap: 14px;
    font-size: 0.95rem;
    line-height: 1.5;

    strong {
      display: block;
      color: var(--heading);
    }
  }

  .dot {
    flex: none;
    width: 14px;
    height: 14px;
    margin-top: 5px;
    border-radius: 50%;
    background: var(--c);
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--c) 18%, transparent);
  }

  @media (max-width: 599px) {
    padding: 24px;
  }
}
</style>
