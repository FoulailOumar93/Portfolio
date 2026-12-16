// Run from the Portfolio root: node update-nexora-translations.cjs
const fs = require('node:fs');
const path = require('node:path');
const rows = {
  projets_projet_de_boutique_e_commerce_inspiree_d: [
    'Projet personnel de boutique e-commerce inspirée du Tamil Nadu, proposant des vêtements modernes, des tenues traditionnelles et des accessoires.',
    'Personal e-commerce project inspired by Tamil Nadu, offering modern clothing, traditional outfits and accessories.',
    'தமிழ்நாட்டின் தாக்கத்தில் உருவாக்கப்பட்ட தனிப்பட்ட இணைய வணிகத் திட்டம்: நவீன ஆடைகள், பாரம்பரிய உடைகள் மற்றும் அணிகலன்கள்.'
  ],
  projets_catalogue_collections_panier_et_interfac: [
    'Catalogue dynamique, recherche, favoris, choix de tailles et de couleurs, panier, interface de commande et design responsive.',
    'Dynamic product catalogue, search, favourites, size and colour selection, shopping cart, checkout interface and responsive design.',
    'மாறும் தயாரிப்புப் பட்டியல், தேடல், விருப்பப் பட்டியல், அளவு மற்றும் நிறத் தேர்வு, வாங்கும் கூடை, ஆர்டர் இடைமுகம் மற்றும் திரைக்கு ஏற்ற வடிவமைப்பு.'
  ],
  projets_react_pour_structurer_les_interfaces_en: [
    'React pour les interfaces, Axios pour les échanges avec l’API REST, Node.js et Express pour le serveur et PostgreSQL pour les données.',
    'React for the user interface, Axios for REST API requests, Node.js and Express for the server, and PostgreSQL for data storage.',
    'பயனர் இடைமுகத்திற்கு React, REST API தொடர்புகளுக்கு Axios, சேவையகத்திற்கு Node.js மற்றும் Express, தரவு சேமிப்பிற்கு PostgreSQL.'
  ],
  nexora_gallery_title: ['Nexora – Aperçu de la boutique', 'Nexora – Store overview', 'Nexora – கடையின் கண்ணோட்டம்'],
  nexora_accueil_title: ['Accueil – Collection hiver', 'Home – Winter collection', 'முகப்பு – குளிர்காலத் தொகுப்பு'],
  nexora_accueil_alt: ['Page d’accueil de Nexora et sa collection hiver', 'Nexora home page featuring the winter collection', 'குளிர்கால ஆடைத் தொகுப்பைக் காட்டும் Nexora முகப்புப் பக்கம்'],
  nexora_accueil_desc: ['Présentation de la marque et de la collection saisonnière.', 'Introduction to the brand and its seasonal collection.', 'பிராண்டின் அறிமுகமும் பருவகால ஆடைத் தொகுப்பும்.'],
  nexora_boutique_title: ['Boutique – Collections', 'Shop – Collections', 'கடை – ஆடைத் தொகுப்புகள்'],
  nexora_boutique_alt: ['Cartes des produits Exclusive Long Sleeve et Classic Shirt', 'Exclusive Long Sleeve and Classic Shirt product cards', 'Exclusive Long Sleeve மற்றும் Classic Shirt தயாரிப்பு அட்டைகள்'],
  nexora_boutique_desc: ['Affichage du catalogue, des prix, des favoris et des collections de produits.', 'Display of the catalogue, prices, favourites and product collections.', 'தயாரிப்புப் பட்டியல், விலைகள், விருப்பப் பட்டியல் மற்றும் தயாரிப்புத் தொகுப்புகளின் காட்சி.'],
  nexora_fiche_produit_title: ['Fiche produit', 'Product details', 'தயாரிப்பு விவரங்கள்'],
  nexora_fiche_produit_alt: ['Fiche du Hoodie & Jogging Premium avec choix de taille et couleur', 'Hoodie & Jogging Premium product page with size and colour options', 'அளவு மற்றும் நிறத் தேர்வுகளுடன் Hoodie & Jogging Premium தயாரிப்புப் பக்கம்'],
  nexora_fiche_produit_desc: ['Sélection de la taille, de la couleur et de la quantité avant l’ajout au panier.', 'Selection of size, colour and quantity before adding the item to the cart.', 'வாங்கும் கூடையில் சேர்ப்பதற்கு முன் அளவு, நிறம் மற்றும் எண்ணிக்கையைத் தேர்வு செய்தல்.'],
  nexora_panier_title: ['Panier', 'Shopping cart', 'வாங்கும் கூடை'],
  nexora_panier_alt: ['Panier latéral avec un article et le total', 'Side cart with an item and the total price', 'ஒரு தயாரிப்பு மற்றும் மொத்த விலையைக் காட்டும் பக்கவாட்டு வாங்கும் கூடை'],
  nexora_panier_desc: ['Récapitulatif des articles sélectionnés, de leurs variantes et du montant total.', 'Summary of selected items, their variants and the total amount.', 'தேர்ந்தெடுக்கப்பட்ட தயாரிப்புகள், அவற்றின் வகைகள் மற்றும் மொத்தத் தொகையின் சுருக்கம்.'],
  nexora_checkout_title: ['Finalisation de la commande', 'Checkout', 'ஆர்டரை நிறைவு செய்தல்'],
  nexora_checkout_alt: ['Formulaire de commande et options de livraison', 'Order form and delivery options', 'ஆர்டர் படிவம் மற்றும் விநியோகத் தேர்வுகள்'],
  nexora_checkout_desc: ['Interface de saisie des informations du client et de choix du mode de livraison.', 'Interface for entering customer information and choosing a delivery method.', 'வாடிக்கையாளர் தகவல்களை உள்ளிட்டு விநியோக முறையைத் தேர்ந்தெடுக்கும் இடைமுகம்.'],
  nexora_resume_commande_title: ['Résumé de commande', 'Order summary', 'ஆர்டர் சுருக்கம்'],
  nexora_resume_commande_alt: ['Résumé de commande avec code promo et bouton de paiement', 'Order summary with a promo code field and payment button', 'சலுகைக் குறியீட்டுப் புலம் மற்றும் பணம் செலுத்தும் பொத்தானுடன் ஆர்டர் சுருக்கம்'],
  nexora_resume_commande_desc: ['Présentation des articles, du total et de l’accès au parcours de paiement.', 'Display of items, the total amount and access to the payment process.', 'தயாரிப்புகள், மொத்தத் தொகை மற்றும் பணம் செலுத்தும் செயல்முறைக்கான அணுகல்.'],
  nexora_collection_kids_title: ['Collection Kids', 'Kids collection', 'சிறுவர் ஆடைத் தொகுப்பு'],
  nexora_collection_kids_alt: ['Catalogue des vêtements streetwear pour enfants', 'Kids streetwear clothing catalogue', 'சிறுவர்களுக்கான நவீன நகர்ப்புற ஆடைப் பட்டியல்'],
  nexora_collection_kids_desc: ['Présentation des vêtements modernes pour enfants et adolescents.', 'Modern clothing for children and teenagers.', 'சிறுவர்கள் மற்றும் பதின்ம வயதினருக்கான நவீன ஆடைகள்.'],
  nexora_kids_tenues_traditionnelles_title: ['Collection traditionnelle', 'Traditional collection', 'பாரம்பரிய ஆடைத் தொகுப்பு'],
  nexora_kids_tenues_traditionnelles_alt: ['Catalogue junior avec churidar et veshti', 'Junior catalogue featuring churidar and veshti', 'சுடிதார் மற்றும் வேட்டி கொண்ட சிறுவர் ஆடைப் பட்டியல்'],
  nexora_kids_tenues_traditionnelles_desc: ['Présentation de tenues traditionnelles inspirées du Tamil Nadu.', 'Traditional outfits inspired by Tamil Nadu.', 'தமிழ்நாட்டின் பாரம்பரியத்தைத் தழுவிய உடைகள்.'],
  nexora_kids_khamis_title: ['Collection Khamis', 'Khamis collection', 'கமீஸ் ஆடைத் தொகுப்பு'],
  nexora_kids_khamis_alt: ['Carte du Nexora Teen Khamis', 'Nexora Teen Khamis product card', 'Nexora Teen Khamis தயாரிப்பு அட்டை'],
  nexora_kids_khamis_desc: ['Exemple de produit de la collection traditionnelle pour adolescents.', 'Example of a product from the traditional collection for teenagers.', 'பதின்ம வயதினருக்கான பாரம்பரிய ஆடைத் தொகுப்பில் ஒரு தயாரிப்பு.'],
  nexora_mobile_title: ['Version mobile', 'Mobile version', 'மொபைல் பதிப்பு'],
  nexora_mobile_alt: ['Page d’accueil Nexora sur smartphone', 'Nexora home page on a smartphone', 'ஸ்மார்ட்போனில் Nexora முகப்புப் பக்கம்'],
  nexora_mobile_desc: ['Navigation et barre de recherche adaptées aux petits écrans.', 'Navigation and search bar adapted to small screens.', 'சிறிய திரைகளுக்கு ஏற்ற வழிசெலுத்தலும் தேடல் பட்டையும்.']
};

const languages = ['fr', 'en', 'ta'];
const dir = path.join(__dirname, 'Lang', 'JSON');
try {
  // Read and validate all dictionaries before writing any file.
  const updates = languages.map((lang, index) => {
    const file = path.join(dir, `${lang}.json`);
    const original = fs.readFileSync(file, 'utf8');
    const data = JSON.parse(original.replace(/^\uFEFF/, ''));
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error(`Dictionnaire invalide : ${file}`);
    }
    const patch = Object.fromEntries(Object.entries(rows).map(([key, values]) => [key, values[index]]));
    return { file, lang, original, result: JSON.stringify({ ...data, ...patch }, null, 2) + '\n' };
  });
  // Keep the original dictionaries outside the tracked project.
  const backup = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'portfolio-lang-'));
  for (const { file, original } of updates) fs.writeFileSync(path.join(backup, path.basename(file)), original, 'utf8');
  for (const { file, result, lang } of updates) {
    fs.writeFileSync(file, result, 'utf8');
    console.log(`OK : ${lang}.json (${Object.keys(rows).length} traductions ajoutees ou actualisees)`);
  }
  console.log(`Sauvegarde des originaux : ${backup}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
