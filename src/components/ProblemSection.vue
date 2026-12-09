<template>
  <section id="probleme" class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">{{ t.problem.eyebrow }}</span>
        <h2>{{ t.problem.title }}</h2>
        <p>{{ t.problem.intro }}</p>
      </div>

      <div class="grid">
        <article v-for="(item, i) in t.problem.items" :key="i" v-reveal="i * 0.08" class="card">
          <div class="icon-bubble"><q-icon :name="icons[i]" /></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'src/i18n';

const { t } = useI18n();
const icons = ['visibility_off', 'sick', 'favorite_border'];
</script>

<style scoped lang="scss">
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 899px) {
    grid-template-columns: 1fr;
  }
}
</style>
