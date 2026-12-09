/** Textes du site en français (langue de référence : en.ts doit avoir la même forme). */
const fr = {
  meta: {
    title: 'Pulmo-Guard · Respirez en confiance',
  },
  nav: {
    main: 'Navigation principale',
    links: {
      probleme: 'Le constat',
      fonctionnement: 'Fonctionnement',
      'pour-qui': 'Pour qui',
      equipe: "L'équipe",
    },
    contact: 'Nous contacter',
    openMenu: 'Ouvrir le menu',
    language: 'Langue',
    themeToDark: 'Passer au thème sombre',
    themeToLight: 'Passer au thème clair',
  },
  footer: {
    logoAlt: 'Logo Pulmo-Guard',
    tagline: 'La prévention respiratoire, au quotidien',
    note: "Pulmo-Guard est actuellement en développement. Les informations de ce site ne remplacent pas l'avis d'un professionnel de santé.",
    copy: 'Équipe Pulmo-Guard',
  },
  hero: {
    eyebrow: 'Dispositif connecté · Prévention respiratoire',
    title: "L'air que vous respirez, ",
    titleEm: 'enfin visible.',
    lead: "Pulmo-Guard est un petit capteur qui se porte sur soi. Il mesure en continu les polluants de l'air intérieur et vous prévient dès que la qualité se dégrade, avec une action simple à suivre.",
    ctaPrimary: 'Être tenu informé',
    ctaSecondary: 'Comment ça marche',
    trust: "Conçu par une équipe d'experts en santé, données et ergonomie",
    deviceAlt: 'Boîtier Pulmo-Guard, voyant {state}',
    notifTitle: 'Air intérieur dégradé',
    notifText: 'Aérez la pièce dès maintenant.',
    statesLabel: 'États du voyant',
  },
  states: {
    green: 'Air sain',
    orange: 'Vigilance',
    red: 'Agir',
  },
  problem: {
    eyebrow: 'Le constat',
    title: 'Un air intérieur pollué ne se voit pas, mais il se ressent.',
    intro:
      "Au bureau, en classe ou à la maison, plusieurs polluants s'accumulent sans qu'on s'en rende compte. Les premiers signaux arrivent souvent trop tard : fatigue, maux de tête, gêne respiratoire.",
    items: [
      {
        title: 'Invisible',
        text: "Les polluants de l'air intérieur n'ont souvent ni odeur ni couleur. Sans mesure, impossible de savoir quand agir.",
      },
      {
        title: 'Des effets bien réels',
        text: "Maux de tête, baisse de concentration, gêne pour respirer : l'inconfort s'installe avant qu'on en comprenne la cause.",
      },
      {
        title: 'Des personnes plus exposées',
        text: 'Pour les personnes asthmatiques, atteintes de BPCO ou âgées, quelques heures dans un air dégradé peuvent suffire à déclencher une gêne.',
      },
    ],
  },
  how: {
    eyebrow: 'Fonctionnement',
    title: 'Mesurer, prévenir, agir. En quelques secondes.',
    intro:
      "Pulmo-Guard se clipse sur le vêtement grâce à un aimant et surveille l'air autour de vous, partout où vous allez.",
    steps: [
      {
        title: 'Capter',
        text: "Des micro-capteurs mesurent en continu plusieurs polluants de l'air intérieur, là où vous êtes.",
      },
      {
        title: 'Signaler',
        text: "Le voyant change de couleur selon la qualité de l'air : un code compris d'un coup d'œil.",
      },
      {
        title: 'Alerter',
        text: "Dès que l'air se dégrade, une notification arrive sur votre smartphone.",
      },
      {
        title: 'Agir',
        text: "L'application indique la démarche à suivre pour assainir l'air rapidement, comme aérer la pièce.",
      },
    ],
    trioAlt: 'Les trois états du voyant Pulmo-Guard : vert, orange et rouge',
    leds: {
      green: "Tout va bien, aucune action n'est nécessaire.",
      orange: "La qualité de l'air commence à baisser.",
      red: "L'air est dégradé : suivez la recommandation.",
    },
  },
  audience: {
    eyebrow: 'Pour qui',
    title: "Pensé d'abord pour celles et ceux qui en ont le plus besoin.",
    items: [
      {
        title: 'Personnes vulnérables',
        text: 'Personnes asthmatiques ou atteintes de BPCO, qui ont tout intérêt à repérer tôt un air dégradé.',
      },
      {
        title: 'Seniors',
        text: 'Trois couleurs, une notification, une action : un usage simple, sans réglage compliqué.',
      },
      {
        title: 'Médecins et pharmaciens',
        text: 'Au contact direct des patients, ils peuvent recommander Pulmo-Guard comme outil de prévention.',
      },
    ],
    compareTitle: 'Ce qui change avec Pulmo-Guard',
    compareText:
      "Aujourd'hui, on trouve surtout des capteurs fixes ou des applications de prévision. Pulmo-Guard mesure l'air là où vous êtes vraiment.",
    columns: ['Pulmo-Guard', 'Capteur fixe', 'Appli de prévision'],
    rows: [
      "Mesure l'air là où vous êtes",
      'Données en temps réel',
      'Se porte sur soi',
      'Alerte avec une action à suivre',
    ],
    yes: 'Oui',
    no: 'Non',
  },
  team: {
    eyebrow: "L'équipe",
    title: 'Santé, technologie et terrain, réunis dans une même équipe.',
    intro:
      "Pour concevoir un dispositif utile, fiable et simple à utiliser, Pulmo-Guard s'appuie sur des expertises complémentaires.",
    items: [
      {
        name: 'Intelligence artificielle',
        role: "Développement du dispositif connecté, de l'application et des modèles d'analyse.",
      },
      {
        name: 'Data science',
        role: "Traitement des mesures et, demain, cartographie de la qualité de l'air.",
      },
      { name: 'Épidémiologie', role: 'Lien entre exposition aux polluants et santé respiratoire.' },
      {
        name: 'Santé-environnement',
        role: "Expertise sur les polluants de l'air intérieur et la réglementation.",
      },
      {
        name: 'Ergonomie',
        role: 'Un objet discret et une appli lisible par tous, seniors compris.',
      },
      {
        name: 'Parcours de soin',
        role: "Intégration dans le suivi des patients et l'éducation thérapeutique.",
      },
      {
        name: 'Développement commercial',
        role: 'Stratégie de marché, partenariats et relation avec les professionnels de santé.',
      },
      { name: 'Qualité', role: 'Démarche qualité et déploiement auprès des établissements.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Intéressé par Pulmo-Guard ?',
    intro:
      'Patient, proche, professionnel de santé ou partenaire : laissez-nous un message. Nous revenons vers vous pour vous présenter Pulmo-Guard et ses prochaines étapes.',
    perks: [
      'Être informé du lancement',
      'Participer aux tests utilisateurs',
      'Échanger sur un partenariat',
    ],
    firstName: 'Prénom *',
    lastName: 'Nom *',
    email: 'E-mail *',
    profile: 'Vous êtes *',
    profiles: {
      patient: 'Patient ou proche',
      medecin: 'Médecin',
      pharmacien: 'Pharmacien',
      pro_sante: 'Autre professionnel de santé',
      partenaire: 'Partenaire ou investisseur',
      autre: 'Autre',
    },
    organization: 'Structure (optionnel)',
    organizationHint: 'Cabinet, pharmacie, établissement, entreprise…',
    message: 'Votre message *',
    consent:
      "J'accepte que l'équipe Pulmo-Guard utilise ces informations pour me recontacter. Elles ne sont ni revendues ni utilisées à d'autres fins.",
    submit: 'Envoyer',
    required: 'Champ obligatoire',
    invalidEmail: 'E-mail invalide',
    maxLength: '2000 caractères maximum',
    consentRequired: 'Merci d’accepter pour envoyer le formulaire',
    demoTitle: 'Mode démo',
    demoText:
      "Le formulaire fonctionne, mais aucune clé Web3Forms n'est configurée (VITE_WEB3FORMS_KEY). Rien n'a été envoyé.",
    demoOk: 'Compris',
    success: 'Merci ! Votre message a bien été envoyé.',
    error: "L'envoi a échoué. Réessayez dans quelques instants.",
  },
  breathe: {
    title: 'Vous avez trouvé le mode respiration',
    subtitle: 'Cohérence cardiaque : 5 s pour inspirer, 5 s pour expirer.',
    inhale: 'Inspirez',
    exhale: 'Expirez',
    cycles: 'Cycles : {n}',
    close: 'Fermer',
    hint: 'Échap pour quitter',
  },
};

export default fr;
export type Messages = typeof fr;
