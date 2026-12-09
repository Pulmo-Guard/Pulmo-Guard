<template>
  <q-page>
    <HeroSection />
    <ProblemSection />
    <HowItWorksSection />
    <AudienceSection />
    <TeamSection />
    <ContactSection />
  </q-page>
</template>

<script setup lang="ts">
import HeroSection from 'components/HeroSection.vue';
import ProblemSection from 'components/ProblemSection.vue';
import HowItWorksSection from 'components/HowItWorksSection.vue';
import AudienceSection from 'components/AudienceSection.vue';
import TeamSection from 'components/TeamSection.vue';
import ContactSection from 'components/ContactSection.vue';

defineOptions({ name: 'IndexPage' });
</script>
