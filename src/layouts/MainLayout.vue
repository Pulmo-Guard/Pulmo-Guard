<template>
  <q-layout view="hHh lpR fff">
    <q-header :class="['site-header', { 'is-scrolled': scrolled }]">
      <div class="container header-inner">
        <a href="#accueil" class="brand" @click.prevent="go('accueil')">
          <img :src="logo" alt="" width="40" height="40" />
          <span>Pulmo-Guard</span>
        </a>

        <nav class="nav gt-sm" :aria-label="t.nav.main">
          <a v-for="id in linkIds" :key="id" :href="`#${id}`" @click.prevent="go(id)">
            {{ t.nav.links[id] }}
          </a>
        </nav>

        <LangSwitch />
        <ThemeToggle />

        <q-btn
          class="btn-pill gt-sm"
          color="secondary"
          unelevated
          no-caps
          :label="t.nav.contact"
          @click="go('contact')"
        />

        <q-btn
          class="lt-md"
          flat
          round
          :color="$q.dark.isActive ? 'white' : 'dark'"
          icon="menu"
          :aria-label="t.nav.openMenu"
          @click="menuOpen = true"
        />
      </div>
    </q-header>

    <q-dialog v-model="menuOpen" position="top" full-width>
      <q-card class="mobile-menu">
        <q-list padding>
          <q-item v-for="id in linkIds" :key="id" v-close-popup clickable @click="go(id)">
            <q-item-section>{{ t.nav.links[id] }}</q-item-section>
          </q-item>
          <q-item>
            <q-btn
              v-close-popup
              class="btn-pill full-width"
              color="secondary"
              unelevated
              no-caps
              :label="t.nav.contact"
              @click="go('contact')"
            />
          </q-item>
        </q-list>
      </q-card>
    </q-dialog>

    <q-page-container>
      <router-view />
    </q-page-container>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <!-- Easter egg : 5 clics sur ce logo (ou le code Konami) -->
          <img
            :src="logo"
            :alt="t.footer.logoAlt"
            width="64"
            height="64"
            class="footer-logo"
            @click="tapLogo"
          />
          <div>
            <strong>Pulmo-Guard</strong>
            <p>{{ t.footer.tagline }}</p>
          </div>
        </div>
        <p class="footer-note">{{ t.footer.note }}</p>
        <p class="footer-copy">© {{ year }} {{ t.footer.copy }}</p>
      </div>
    </footer>

    <BreatheMode v-model="breathing" />
  </q-layout>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import logo from 'assets/logo.png';
import { useScrollTo } from 'src/composables/useScrollTo';
import { useEasterEgg } from 'src/composables/useEasterEgg';
import { useI18n } from 'src/i18n';
import LangSwitch from 'components/LangSwitch.vue';
import BreatheMode from 'components/BreatheMode.vue';
import ThemeToggle from 'components/ThemeToggle.vue';

defineOptions({ name: 'MainLayout' });

const linkIds = ['probleme', 'fonctionnement', 'pour-qui', 'equipe'] as const;

const { t } = useI18n();
const go = useScrollTo();
const menuOpen = ref(false);
const scrolled = ref(false);
const year = new Date().getFullYear();
const { active: breathing, tapLogo } = useEasterEgg();

const onScroll = () => (scrolled.value = window.scrollY > 12);
onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<style scoped lang="scss">
.site-header {
  background: transparent;
  color: var(--heading);
  transition:
    background 0.25s ease,
    box-shadow 0.25s ease;

  &.is-scrolled {
    background: var(--header-bg);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 var(--line);
  }
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 76px;
}

.brand {
  font-family: var(--font-heading);
  display: flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  color: var(--heading);
  font-weight: 700;
  font-size: 1.15rem;
  text-decoration: none;

  img {
    border-radius: 50%;
    transition: background 0.3s;
  }
}

.body--dark .brand img {
  background: var(--mint);
}

.nav {
  display: flex;
  gap: 28px;

  a {
    color: var(--heading);
    font-size: 0.95rem;
    font-weight: 500;
    text-decoration: none;
    opacity: 0.8;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
      color: var(--accent);
    }
  }
}

.mobile-menu {
  border-radius: 0 0 22px 22px;
  font-weight: 500;
  color: var(--heading);
  background: var(--surface);
}

.site-footer {
  background: var(--footer-bg);
  color: var(--sky);
  padding: 56px 0 40px;
  font-size: 0.92rem;
}

.footer-inner {
  display: grid;
  gap: 20px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 16px;

  img {
    background: var(--mint);
    border-radius: 50%;
    padding: 4px;
  }

  .footer-logo {
    cursor: pointer;
    transition: transform 0.2s;

    &:active {
      transform: scale(0.92);
    }
  }

  strong {
    font-family: var(--font-heading);
    color: var(--mint);
    font-size: 1.1rem;
  }

  p {
    margin: 0;
  }
}

.footer-note {
  max-width: 640px;
  margin: 0;
  opacity: 0.85;
}

.footer-copy {
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid rgba(141, 169, 196, 0.2);
  opacity: 0.7;
}
</style>
