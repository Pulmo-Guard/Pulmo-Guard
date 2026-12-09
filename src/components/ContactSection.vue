<template>
  <section id="contact" class="section">
    <div class="container contact-grid">
      <div v-reveal class="contact-intro">
        <span class="eyebrow">{{ t.contact.eyebrow }}</span>
        <h2>{{ t.contact.title }}</h2>
        <p>{{ t.contact.intro }}</p>
        <ul class="perks">
          <li v-for="(perk, i) in t.contact.perks" :key="i">
            <q-icon name="check_circle" color="secondary" /> {{ perk }}
          </li>
        </ul>
      </div>

      <q-form ref="formRef" v-reveal="0.1" class="form" greedy @submit="onSubmit">
        <div class="row-2">
          <q-input
            v-model.trim="form.first_name"
            outlined
            :label="t.contact.firstName"
            autocomplete="given-name"
            :rules="[required]"
          />
          <q-input
            v-model.trim="form.last_name"
            outlined
            :label="t.contact.lastName"
            autocomplete="family-name"
            :rules="[required]"
          />
        </div>

        <q-input
          v-model.trim="form.email"
          outlined
          type="email"
          :label="t.contact.email"
          autocomplete="email"
          :rules="[required, validEmail]"
        />

        <q-select
          v-model="form.profile"
          outlined
          :label="t.contact.profile"
          :options="profiles"
          emit-value
          map-options
          :rules="[required]"
        />

        <q-input
          v-model.trim="form.organization"
          outlined
          :label="t.contact.organization"
          :hint="t.contact.organizationHint"
          autocomplete="organization"
        />

        <q-input
          v-model.trim="form.message"
          outlined
          type="textarea"
          autogrow
          :label="t.contact.message"
          input-style="min-height: 110px"
          :rules="[required, (v: string) => v.length <= 2000 || t.contact.maxLength]"
        />

        <!-- Champ piège anti-spam, invisible pour les humains -->
        <input
          v-model="honeypot"
          class="hp"
          type="text"
          name="website"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
        />

        <q-field
          :model-value="form.consent"
          borderless
          dense
          :rules="[(v: boolean) => v || t.contact.consentRequired]"
        >
          <q-checkbox v-model="form.consent" color="secondary">
            <span class="consent">{{ t.contact.consent }}</span>
          </q-checkbox>
        </q-field>

        <q-btn
          type="submit"
          class="btn-pill full-width"
          color="secondary"
          unelevated
          no-caps
          size="lg"
          :label="t.contact.submit"
          icon-right="send"
          :loading="sending"
        />
      </q-form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue';
import { useQuasar, type QForm } from 'quasar';
import { WEB3FORMS_KEY } from 'src/config';
import { useAppNotify } from 'src/composables/useAppNotify';
import { useI18n } from 'src/i18n';

const $q = useQuasar();
const notify = useAppNotify();
const { t, locale, messages } = useI18n();

type ProfileId = keyof typeof messages.fr.contact.profiles;
const profileIds: ProfileId[] = [
  'patient',
  'medecin',
  'pharmacien',
  'pro_sante',
  'partenaire',
  'autre',
];
const profiles = computed(() =>
  profileIds.map((value) => ({ value, label: t.value.contact.profiles[value] })),
);

const empty = () => ({
  first_name: '',
  last_name: '',
  email: '',
  profile: null as ProfileId | null,
  organization: '',
  message: '',
  consent: false,
});

const form = reactive(empty());
const formRef = ref<QForm | null>(null);
const honeypot = ref('');
const sending = ref(false);

const required = (v: unknown) => (v !== null && v !== '' ? true : t.value.contact.required);
const validEmail = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || t.value.contact.invalidEmail;

async function onSubmit() {
  if (honeypot.value) return; // robot détecté : on ignore silencieusement
  sending.value = true;
  try {
    if (!WEB3FORMS_KEY) {
      $q.dialog({
        title: t.value.contact.demoTitle,
        message: t.value.contact.demoText,
        ok: { label: t.value.contact.demoOk, color: 'secondary', unelevated: true, noCaps: true },
      });
      return;
    }
    // L'e-mail reçu par l'équipe reste en français, quelle que soit la langue du visiteur
    const profileLabel = form.profile ? messages.fr.contact.profiles[form.profile] : '';
    // Web3Forms transforme la requête en e-mail : https://web3forms.com
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Pulmo-Guard · nouvelle demande de ${form.first_name} ${form.last_name}`,
        from_name: 'Site Pulmo-Guard',
        replyto: form.email,
        Prénom: form.first_name,
        Nom: form.last_name,
        'E-mail': form.email,
        Profil: profileLabel,
        Structure: form.organization || '—',
        Message: form.message,
        Langue: locale.value.toUpperCase(),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
    if (!res.ok || String(data.success) !== 'true') throw new Error('envoi refusé');
    notify.success(t.value.contact.success);
    Object.assign(form, empty());
    await nextTick();
    formRef.value?.resetValidation();
  } catch {
    notify.error(t.value.contact.error);
  } finally {
    sending.value = false;
  }
}
</script>

<style scoped lang="scss">
.contact-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 64px;
  align-items: start;

  @media (max-width: 899px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

.contact-intro {
  position: sticky;
  top: 110px;

  h2 {
    font-size: clamp(1.9rem, 3.4vw, 2.6rem);
    line-height: 1.15;
    font-weight: 600;
  }

  p {
    margin: 16px 0 28px;
    font-size: 1.05rem;
  }

  @media (max-width: 899px) {
    position: static;
  }
}

.perks {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--heading);
  font-weight: 500;

  li {
    display: flex;
    align-items: center;
    gap: 10px;
  }
}

.form {
  display: grid;
  gap: 6px;
  padding: 40px;
  border-radius: 28px;
  background: var(--bg-soft);
  border: 1px solid var(--line);

  @media (max-width: 599px) {
    padding: 24px 18px;
  }

  :deep(.q-field--outlined .q-field__control) {
    background: var(--surface);
    border-radius: 14px;
  }
}

.row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 499px) {
    grid-template-columns: 1fr;
  }
}

.consent {
  font-size: 0.85rem;
  line-height: 1.45;
}

.hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}
</style>
