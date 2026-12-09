<template>
  <section id="equipe" class="section section--mint">
    <div class="container">
      <div v-reveal class="section-head section-head--center">
        <span class="eyebrow">{{ t.team.eyebrow }}</span>
        <h2>{{ t.team.title }}</h2>
        <p>{{ t.team.intro }}</p>
      </div>

      <div class="grid">
        <article v-for="(e, i) in t.team.items" :key="i" v-reveal="(i % 4) * 0.06" class="skill">
          <q-icon :name="icons[i]" class="skill-icon" />
          <h3>{{ e.name }}</h3>
          <p>{{ e.role }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'src/i18n';

const { t } = useI18n();
const icons = [
  'psychology',
  'insights',
  'query_stats',
  'eco',
  'accessibility_new',
  'route',
  'business_center',
  'verified',
];
</script>

<style scoped lang="scss">
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;

  @media (max-width: 1023px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 559px) {
    grid-template-columns: 1fr;
  }
}

.skill {
  padding: 26px;
  border-radius: 20px;
  background: var(--surface);
  border: 1px solid var(--line);

  h3 {
    font-size: 1.02rem;
    font-weight: 600;
    line-height: 1.3;
    margin: 14px 0 6px;
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.55;
  }
}

.skill-icon {
  font-size: 28px;
  color: var(--accent);
}
</style>
