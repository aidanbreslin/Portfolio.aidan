// Informations réutilisées partout. C'est le premier fichier à ouvrir pour une mise à jour.
export const SITE = {
  // À CONFIRMER : domaine définitif, sans www et sans barre finale.
  // Il sert aux balises canonical, au sitemap, à robots.txt et à l'aperçu WhatsApp.
  url: 'https://aidanbreslin.ch',
  name: 'Aidan Breslin',
  phone: '+41 77 493 56 48',
  phoneHref: 'tel:+41774935648',
  city: 'Genève',
  demoUrl: 'https://site-temoin.pages.dev',
};

export const OFFER = {
  price: 999,
  regularPrice: 1900,
  // Places « studio fondateur » : passer spotsLeft à 2, 1, puis 0 après chaque signature.
  spots: 3,
  spotsLeft: 3,
};
