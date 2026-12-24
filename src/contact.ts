// Valeurs lues dans le fichier .env (en local) ou dans les variables de build Cloudflare (en ligne).
export const EMAIL: string = (import.meta.env.PUBLIC_CONTACT_EMAIL ?? '').trim();
// Clé publique par nature : elle permet seulement d'écrire à la boîte qui lui est associée.
export const FORM_KEY: string = (import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '').trim();
// Jeton Cloudflare Web Analytics : public lui aussi. Vide = aucune statistique sur le site.
export const ANALYTICS_TOKEN: string = (import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '').trim();

// En ligne, on refuse une configuration à moitié remplie : un formulaire actif exige un e-mail
// dans les mentions légales. Sans aucune variable, le site se publie, formulaire désactivé.
if (FORM_KEY && !EMAIL && (process.env.WORKERS_CI || process.env.CF_PAGES))
  throw new Error('PUBLIC_CONTACT_EMAIL manque dans les variables de build Cloudflare.');
if (!EMAIL) console.warn('[contact] PUBLIC_CONTACT_EMAIL est vide : le site n\'affiche aucune adresse e-mail.');
if (!FORM_KEY) console.warn('[contact] PUBLIC_WEB3FORMS_KEY est vide : le formulaire n\'envoie pas encore directement.');
