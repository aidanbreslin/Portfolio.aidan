// Informations réutilisées partout. C'est le premier fichier à ouvrir pour une mise à jour.
export const SITE = {
  // Adresse du site, sans www ni barre finale. Sert à Google et à l'aperçu des liens.
  // Il sert aux balises canonical, au sitemap, à robots.txt et à l'aperçu WhatsApp.
  url: 'https://aidanbreslin.ch',
  name: 'Aidan Breslin',
  phone: '+41 77 493 56 48',
  phoneHref: 'tel:+41774935648',
  city: 'Genève',
  legal: 'création de sites web (entreprise individuelle)',
  street: 'Chemin des Béatrix 7',
  postalCode: '1248',
  town: 'Hermance',
  demoUrl: 'https://site-temoin.pages.dev',
};

// Prix unique, en francs suisses. Le bloc Tarif et les données Google le reprennent.
// La description Google, elle, se modifie dans src/pages/index.astro.
export const PRICE = 999;
// Paiement en deux fois : à la signature, puis à la mise en ligne. Repris dans Tarif et Conditions.
export const DEPOSIT = 500;
export const BALANCE = PRICE - DEPOSIT;
