# Site d'Aidan Breslin, sites pour studios

Site vitrine fait avec [Astro](https://astro.build). Astro lit les fichiers du dossier `src/` et fabrique de simples pages HTML dans le dossier `dist/`. C'est `dist/` qui est publié : il n'y a ni serveur ni base de données à entretenir.

Le cycle est toujours le même : **modifier → vérifier → reconstruire → publier**.

## 1. Installer (une seule fois)

Il faut [Node.js](https://nodejs.org) 22.23.4 ou plus récent, et Git. Dans un terminal, dans le dossier du projet :

```bash
npm install
cp .env.example .env
```

Ouvrir ensuite `.env` et compléter :

| Variable | À quoi elle sert | Si elle est vide |
| --- | --- | --- |
| `PUBLIC_CONTACT_EMAIL` | adresse affichée sur le site et dans les pages légales | aucune adresse affichée ; la publication échoue exprès si la clé du formulaire, elle, est remplie |
| `PUBLIC_WEB3FORMS_KEY` | envoi du formulaire ([web3forms.com](https://web3forms.com)) | le formulaire ouvre la messagerie du visiteur |
| `PUBLIC_CF_ANALYTICS_TOKEN` | statistiques Cloudflare, sans cookies | aucune statistique |

Ces trois valeurs sont visibles dans le site publié, c'est normal. **Ne jamais y mettre de mot de passe ni de clé secrète.** Le fichier `.env` reste sur l'ordinateur, il n'est pas envoyé sur GitHub.

La politique de confidentialité s'adapte toute seule : elle cite Web3Forms et les statistiques seulement s'ils sont activés.

## 2. Modifier

```bash
npm run dev
```

Ouvrir http://localhost:4321 : la page se met à jour à chaque sauvegarde. `Ctrl + C` pour arrêter.

| Je veux changer… | Fichier |
| --- | --- |
| le prix et son paiement en deux fois, le téléphone, l'adresse, le domaine | `src/config.mjs` |
| le texte d'une section | `src/components/` : `Hero`, `Constat`, `Methode`, `Inclus`, `Concepts`, `Tarif`, `Faq`, `APropos`, `Contact` |
| le menu, le pied de page | `src/components/Header.astro`, `Footer.astro` |
| le titre et la description Google de l'accueil | bas de `src/pages/index.astro` |
| les pages légales | `src/pages/mentions-legales.astro`, `confidentialite.astro`, `conditions.astro` |
| les couleurs | haut de `src/styles/global.css` (thème clair, puis thème sombre) |
| ma photo | déposer `portrait.jpg` dans `src/assets/` : elle remplace « AB » |
| l'aperçu WhatsApp | remplacer `public/og.png` (1200 × 630) |

À savoir :

- Si une règle de paiement ou d'annulation change, corriger la date en haut de la page Conditions.
- Si le prix change, corriger aussi la description Google dans `src/pages/index.astro` : elle contient « 999 CHF ».
- Si la politique de confidentialité change, corriger sa date.
- Les textes entre apostrophes `'…'` qui contiennent une apostrophe doivent passer entre guillemets `"…"`.

## 3. Reconstruire et vérifier

```bash
npm run build     # fabrique dist/ ; doit finir par « Complete! »
npm run preview   # montre le résultat exact sur http://localhost:4321
```

Regarder la page sur ordinateur et en largeur de téléphone, puis essayer le formulaire.

## 4. Mettre en ligne

### La première fois

1. Sur [dash.cloudflare.com](https://dash.cloudflare.com) : **Compute**, **Workers & Pages**, **Create application**, **From Git repository**, puis choisir ce dépôt.
2. Garder la commande `npm run build` et la commande `npx wrangler deploy`. Le fichier `wrangler.jsonc` indique à Cloudflare de publier le dossier `dist`.
3. Lancer le déploiement.
4. Dans **Settings**, **Build**, **Build variables and secrets**, recopier les lignes de `.env`, puis relancer un déploiement. Attention : l'autre rubrique « Variables & Secrets » ne sert pas à la fabrication du site.
5. Ajouter le nom de domaine à Cloudflare, puis le relier dans **Settings**, **Domains & Routes**.
6. Rediriger `www` vers le domaine principal avec une [règle de redirection](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/).

### Ensuite, à chaque modification

```bash
git add -A
git commit -m "Ce que j'ai changé"
git push
```

Un `git push` sur la branche de production suffit : Cloudflare reconstruit et publie le site tout seul. Une variable modifiée dans Cloudflare ne prend effet qu'après un nouveau déploiement.

### Revenir en arrière

Dans Cloudflare, onglet **Deployments** du projet : choisir une version précédente et la rétablir. Puis corriger le code, sinon le prochain `git push` remettra l'erreur en ligne.

## Statistiques

Dans Cloudflare, **Web Analytics** : ajouter le site, choisir l'installation par **extrait JavaScript** (« JS snippet »), et copier seulement le jeton, la suite de lettres et de chiffres après `"token":`. Le coller dans `PUBLIC_CF_ANALYTICS_TOKEN`.

Ne pas activer en plus l'installation automatique, sinon les visites seraient comptées deux fois. Laisser aussi « Bot Fight Mode » désactivé : il dépose un cookie, alors que la politique de confidentialité promet qu'il n'y en a pas.

## Entretien

Deux ou trois fois par an :

```bash
npm audit         # doit afficher « found 0 vulnerabilities »
npm update
npm run build
```

Ne pas lancer `npm audit fix --force` sans réfléchir : la commande peut installer une version d'Astro incompatible.

Le bloc `overrides` de `package.json` impose des versions corrigées de `css-select`, `css-what` et `domutils`, trois paquets utilisés par Astro. Il pourra être supprimé quand Astro les aura mis à jour : le retirer, lancer `npm install`, puis `npm audit`.
