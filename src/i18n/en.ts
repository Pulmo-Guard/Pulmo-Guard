import type { Messages } from './fr';

/** English copy. Must keep the same shape as fr.ts (enforced by the Messages type). */
const en: Messages = {
  meta: {
    title: 'Pulmo-Guard · Breathe with confidence',
  },
  nav: {
    main: 'Main navigation',
    links: {
      probleme: 'The problem',
      fonctionnement: 'How it works',
      'pour-qui': "Who it's for",
      equipe: 'The team',
    },
    contact: 'Contact us',
    openMenu: 'Open menu',
    language: 'Language',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
  },
  footer: {
    logoAlt: 'Pulmo-Guard logo',
    tagline: 'Everyday respiratory prevention',
    note: 'Pulmo-Guard is currently in development. The information on this site does not replace advice from a healthcare professional.',
    copy: 'Pulmo-Guard team',
  },
  hero: {
    eyebrow: 'Connected device · Respiratory prevention',
    title: 'The air you breathe, ',
    titleEm: 'finally visible.',
    lead: 'Pulmo-Guard is a small wearable sensor. It continuously measures indoor air pollutants and warns you as soon as air quality drops, with one simple action to take.',
    ctaPrimary: 'Keep me posted',
    ctaSecondary: 'How it works',
    trust: 'Designed by a team of experts in health, data and ergonomics',
    deviceAlt: 'Pulmo-Guard device, {state} light',
    notifTitle: 'Poor indoor air',
    notifText: 'Air out the room now.',
    statesLabel: 'Light states',
  },
  states: {
    green: 'Healthy air',
    orange: 'Caution',
    red: 'Act now',
  },
  problem: {
    eyebrow: 'The problem',
    title: "Polluted indoor air can't be seen, but it can be felt.",
    intro:
      'At the office, at school or at home, pollutants build up without us noticing. The first signs often come too late: fatigue, headaches, trouble breathing.',
    items: [
      {
        title: 'Invisible',
        text: "Indoor air pollutants often have no smell and no colour. Without measuring, there's no way to know when to act.",
      },
      {
        title: 'Very real effects',
        text: 'Headaches, poor concentration, shortness of breath: discomfort sets in before we understand the cause.',
      },
      {
        title: 'Some people are more exposed',
        text: 'For people with asthma or COPD, and for older adults, a few hours in poor air can be enough to trigger symptoms.',
      },
    ],
  },
  how: {
    eyebrow: 'How it works',
    title: 'Measure, warn, act. In seconds.',
    intro:
      'Pulmo-Guard clips onto your clothes with a magnet and monitors the air around you, wherever you go.',
    steps: [
      {
        title: 'Sense',
        text: 'Micro-sensors continuously measure several indoor air pollutants, right where you are.',
      },
      {
        title: 'Signal',
        text: 'The light changes colour with air quality: a code you understand at a glance.',
      },
      {
        title: 'Alert',
        text: 'As soon as air quality drops, a notification arrives on your smartphone.',
      },
      {
        title: 'Act',
        text: 'The app tells you what to do to clean the air quickly, such as airing out the room.',
      },
    ],
    trioAlt: 'The three Pulmo-Guard light states: green, orange and red',
    leds: {
      green: 'All good, no action needed.',
      orange: 'Air quality is starting to drop.',
      red: 'The air is poor: follow the recommendation.',
    },
  },
  audience: {
    eyebrow: "Who it's for",
    title: 'Designed first for the people who need it most.',
    items: [
      {
        title: 'Vulnerable people',
        text: 'People with asthma or COPD, who benefit most from spotting poor air early.',
      },
      {
        title: 'Seniors',
        text: 'Three colours, one notification, one action: simple to use, no complicated settings.',
      },
      {
        title: 'Doctors and pharmacists',
        text: 'In direct contact with patients, they can recommend Pulmo-Guard as a prevention tool.',
      },
    ],
    compareTitle: 'What Pulmo-Guard changes',
    compareText:
      'Today, the options are mostly fixed sensors or forecast apps. Pulmo-Guard measures the air where you actually are.',
    columns: ['Pulmo-Guard', 'Fixed sensor', 'Forecast app'],
    rows: [
      'Measures the air where you are',
      'Real-time data',
      'Wearable',
      'Alerts with an action to take',
    ],
    yes: 'Yes',
    no: 'No',
  },
  team: {
    eyebrow: 'The team',
    title: 'Health, technology and field experience, in one team.',
    intro:
      'To design a device that is useful, reliable and easy to use, Pulmo-Guard draws on complementary expertise.',
    items: [
      {
        name: 'Artificial intelligence',
        role: 'Development of the connected device, the app and the analysis models.',
      },
      {
        name: 'Data science',
        role: 'Processing measurements and, in the future, mapping air quality.',
      },
      { name: 'Epidemiology', role: 'Links between pollutant exposure and respiratory health.' },
      {
        name: 'Environmental health',
        role: 'Expertise on indoor air pollutants and regulations.',
      },
      {
        name: 'Ergonomics',
        role: 'A discreet device and an app everyone can read, seniors included.',
      },
      {
        name: 'Care pathways',
        role: 'Integration into patient follow-up and therapeutic education.',
      },
      {
        name: 'Business development',
        role: 'Market strategy, partnerships and relations with healthcare professionals.',
      },
      { name: 'Quality', role: 'Quality management and rollout to healthcare facilities.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Interested in Pulmo-Guard?',
    intro:
      "Patient, relative, healthcare professional or partner: leave us a message. We'll get back to you to present Pulmo-Guard and its next steps.",
    perks: ['Hear about the launch', 'Take part in user testing', 'Discuss a partnership'],
    firstName: 'First name *',
    lastName: 'Last name *',
    email: 'Email *',
    profile: 'You are *',
    profiles: {
      patient: 'Patient or relative',
      medecin: 'Doctor',
      pharmacien: 'Pharmacist',
      pro_sante: 'Other healthcare professional',
      partenaire: 'Partner or investor',
      autre: 'Other',
    },
    organization: 'Organisation (optional)',
    organizationHint: 'Practice, pharmacy, facility, company…',
    message: 'Your message *',
    consent:
      'I agree that the Pulmo-Guard team may use this information to contact me. It will not be sold or used for any other purpose.',
    submit: 'Send',
    required: 'Required field',
    invalidEmail: 'Invalid email',
    maxLength: '2000 characters maximum',
    consentRequired: 'Please accept to send the form',
    demoTitle: 'Demo mode',
    demoText:
      'The form works, but no Web3Forms key is configured (VITE_WEB3FORMS_KEY). Nothing was sent.',
    demoOk: 'Got it',
    success: 'Thank you! Your message has been sent.',
    error: 'Sending failed. Please try again in a moment.',
  },
  breathe: {
    title: 'You found breathing mode',
    subtitle: 'Cardiac coherence: breathe in for 5 s, out for 5 s.',
    inhale: 'Breathe in',
    exhale: 'Breathe out',
    cycles: 'Cycles: {n}',
    close: 'Close',
    hint: 'Esc to exit',
  },
};

export default en;
