// Valeurs lues dans le fichier .env (en local) ou dans les variables Cloudflare Pages (en ligne).
export const EMAIL: string = (import.meta.env.PUBLIC_CONTACT_EMAIL ?? '').trim();
// Clé publique par nature : elle permet seulement d'écrire à la boîte qui lui est associée.
export const FORM_KEY: string = (import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '').trim();
// Jeton Cloudflare Web Analytics : public lui aussi. Vide = aucune statistique sur le site.
export const ANALYTICS_TOKEN: string = (import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? '').trim();

// Les mentions légales exigent un e-mail : on refuse de publier sur Cloudflare Pages sans lui.
if (!EMAIL && process.env.CF_PAGES) throw new Error('PUBLIC_CONTACT_EMAIL manque dans les variables Cloudflare Pages.');
if (!EMAIL) console.warn('[contact] PUBLIC_CONTACT_EMAIL est vide : le site n\'affiche aucune adresse e-mail.');
if (!FORM_KEY) console.warn('[contact] PUBLIC_WEB3FORMS_KEY est vide : le formulaire n\'envoie pas encore directement.');
