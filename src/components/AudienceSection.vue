<template>
  <section id="pour-qui" class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">{{ t.audience.eyebrow }}</span>
        <h2>{{ t.audience.title }}</h2>
      </div>

      <div class="grid">
        <article v-for="(a, i) in t.audience.items" :key="i" v-reveal="i * 0.08" class="card">
          <div class="icon-bubble"><q-icon :name="icons[i]" /></div>
          <h3>{{ a.title }}</h3>
          <p>{{ a.text }}</p>
        </article>
      </div>

      <div v-reveal class="compare">
        <div class="compare-head">
          <h3>{{ t.audience.compareTitle }}</h3>
          <p>{{ t.audience.compareText }}</p>
        </div>
        <q-markup-table flat class="table" separator="horizontal">
          <thead>
            <tr>
              <th class="text-left" />
              <th v-for="(col, j) in t.audience.columns" :key="j" :class="{ ours: j === 0 }">
                {{ col }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, r) in rows" :key="r">
              <td class="text-left">{{ t.audience.rows[r] }}</td>
              <td v-for="(v, j) in row.values" :key="j" :class="{ ours: j === 0 }">
                <q-icon
                  :name="v ? 'check_circle' : 'remove'"
                  :color="v ? (j === 0 ? 'secondary' : 'accent') : 'grey-5'"
                  size="22px"
                  :aria-label="v ? t.audience.yes : t.audience.no"
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'src/i18n';

const { t } = useI18n();
const icons = ['monitor_heart', 'elderly', 'medical_services'];

// Une ligne par critère (libellés dans src/i18n), colonnes : Pulmo-Guard, capteur fixe, appli
const rows = [
  { values: [true, false, false] },
  { values: [true, true, false] },
  { values: [true, false, true] },
  { values: [true, false, false] },
];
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

.compare {
  display: grid;
  grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
  gap: 40px;
  align-items: center;
  margin-top: 72px;
  padding: 48px;
  border-radius: 28px;
  background: var(--navy);
  border: 1px solid var(--line);

  h3 {
    color: #fff;
    font-size: 1.6rem;
    font-weight: 600;
    line-height: 1.2;
  }

  p {
    margin: 14px 0 0;
    color: var(--sky);
  }

  @media (max-width: 899px) {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 28px 20px;
  }
}

.table {
  border-radius: 18px;
  font-size: 0.92rem;

  th {
    font-weight: 600;
    color: var(--muted);
    white-space: normal;
    line-height: 1.3;
  }

  th,
  td {
    padding: 12px 10px;

    @media (max-width: 599px) {
      padding: 10px 6px;
      font-size: 0.8rem;
    }
  }

  td {
    text-align: center;
    color: var(--heading);
    white-space: normal;
  }

  td.text-left {
    min-width: 110px;
    text-align: left;
  }

  background: var(--surface);

  .ours {
    background: var(--accent-soft);
    color: var(--accent);
  }
}
</style>
