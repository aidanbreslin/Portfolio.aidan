# Site professionnel d'Aidan Breslin

Site vitrine en [Astro](https://astro.build), 100 % statique : Astro transforme les fichiers de `src/` en pages HTML complètes dans `dist/`. Tout le texte est dans le HTML, donc lisible par Google et ChatGPT sans JavaScript.

## Démarrer

```bash
npm install
cp .env.example .env   # puis compléter l'e-mail et la clé du formulaire
npm run dev            # http://localhost:4321, mis à jour à chaque sauvegarde
npm run build          # fabrique dist/
npm run preview        # montre dist/, le site tel qu'il sera en ligne
```

Il faut Node.js 22.23.4 ou plus récent.

## Où changer quoi

| Je veux changer… | Fichier |
| --- | --- |
| le domaine, le téléphone, l'adresse, le prix | `src/config.mjs` |
| l'e-mail affiché, la clé Web3Forms | `.env` en local, variables d'environnement sur Cloudflare Pages |
| le texte d'une section | `src/components/` (un fichier par section) |
| les couleurs, les polices | haut de `src/styles/global.css` |
| le titre et la description Google | `src/pages/` |
| ma photo | déposer `portrait.jpg` dans `src/assets/` |

`PUBLIC_CONTACT_EMAIL` et `PUBLIC_WEB3FORMS_KEY` sont visibles dans le site publié, c'est normal. Le fichier `.env` n'est pas envoyé sur GitHub : il faut donc recopier ces deux variables dans Cloudflare Pages.

## Le formulaire

- Avec une clé Web3Forms : la demande est envoyée directement.
- Sans clé, avec un e-mail : la messagerie du visiteur s'ouvre, message prérempli.
- Sans clé ni e-mail : le formulaire dit qu'il n'est pas activé et renvoie au téléphone.

La page de confidentialité s'adapte selon que la clé est présente ou non.

## Avant la mise en ligne

- [ ] Confirmer le domaine dans `src/config.mjs`
- [ ] Compléter les deux variables et envoyer un vrai message de test
- [ ] Dans Cloudflare, laisser « Bot Fight Mode » et Web Analytics désactivés : le premier dépose un cookie, le second est une statistique, et la page de confidentialité promet l'absence des deux
- [ ] Rediriger `www` vers le domaine principal avec une « Bulk Redirect » dans Cloudflare : le fichier `_redirects` de Pages ne sait pas rediriger d'un domaine à un autre
