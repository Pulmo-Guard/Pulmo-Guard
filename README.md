# Pulmo-Guard · site vitrine

Site vitrine one page de Pulmo-Guard.
Quasar 2 + Vue 3 + TypeScript, sur la même base que `utility-app`.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:5021
npm run build      # sortie dans dist/spa
```

## Recevoir les demandes par e-mail

Le site n'a ni base de données ni serveur : le formulaire passe par **Web3Forms** (gratuit),
qui envoie chaque demande par e-mail.

1. Sur [web3forms.com](https://web3forms.com), saisis ton adresse e-mail : tu reçois une clé d'accès.
2. Copie `.env.example` en `.env` et mets cette clé dans `VITE_WEB3FORMS_KEY`.
3. Les demandes arrivent directement dans ta boîte (prénom, nom, e-mail, profil, structure, message).
   « Répondre » renvoie à l'adresse du visiteur.

La clé est publique par conception (elle ne permet que d'envoyer vers ton adresse) : elle peut
apparaître dans le code du site sans risque.

Sans `VITE_WEB3FORMS_KEY`, le site tourne en **mode démo** : le formulaire se valide mais n'envoie rien.

## Textes et traductions (FR / EN)

Tous les textes du site sont dans `src/i18n/fr.ts` et `src/i18n/en.ts`. Les deux fichiers doivent
garder la même structure : si une clé manque côté anglais, `npm run build` le signale.
La langue suit celle du navigateur à la première visite, puis le choix du sélecteur FR / EN est mémorisé.
Les e-mails reçus via le formulaire restent en français (avec la langue du visiteur indiquée).

## Déployer sur GitHub Pages

Le workflow `.github/workflows/build.yml` build et publie sur la branche `gh-pages` à chaque push
sur `main`. Ajoute `VITE_WEB3FORMS_KEY` dans
**Settings > Secrets and variables > Actions**, puis active Pages sur la branche `gh-pages`.

## Structure

```
src/
  components/   une section du site par fichier (Hero, Constat, Fonctionnement, Pour qui, Équipe, Contact)
  layouts/      en-tête et pied de page
  boot/         polices, directive v-reveal (apparition au scroll)
  config.ts     adresse de réception du formulaire
  css/          charte graphique (palette, typo Poppins)
```

Palette : `#0b2545` `#134074` `#3a9679` `#8da9c4` `#eef4ed`
