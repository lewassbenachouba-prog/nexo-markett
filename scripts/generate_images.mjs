import fs from "node:fs";

const TAXONOMY = {
  "LEGO": ["LEGO Technic", "LEGO Star Wars", "LEGO City", "LEGO Harry Potter", "LEGO Minecraft", "LEGO Speed Champions", "LEGO Creator", "LEGO Architecture", "LEGO Ninjago"],
  "Jouets": ["Playmobil", "Figurines", "Voitures télécommandées", "Circuits de voitures", "Peluches", "Jeux de construction", "Jeux éducatifs"],
  "Jeux vidéo": ["PS5", "PS4", "Xbox", "Nintendo Switch", "Manettes", "Casques gaming", "Claviers gaming", "Souris gaming", "Écrans", "Fauteuils gaming", "Cartes cadeaux", "Jeux vidéo"],
  "Sport": ["Ballons de football", "Ballons de basket", "Ballons de rugby", "Raquettes de tennis", "Raquettes de badminton", "Gants de boxe", "Sacs de sport", "Musculation", "Tapis de yoga", "Accessoires de fitness"],
  "Running": ["Chaussures de running", "Vêtements de running", "Montres sportives", "Gourdes", "Sacs d'hydratation", "Chaussettes de sport", "Écouteurs de sport", "Accessoires de course"],
  "Mode": ["Chaussures Nike", "Chaussures Adidas", "Chaussures Puma", "Chaussures Asics", "Chaussures New Balance", "Vêtements homme", "Vêtements femme", "Vêtements enfant", "Sweats", "Pantalons", "Jeans", "Vestes", "Doudounes", "T-shirts", "Shorts", "Casquettes", "Bonnets", "Sacs", "Montres", "Lunettes"],
  "Maison": ["Aspirateurs", "Aspirateurs robots", "Balais", "Lave-linge", "Sèche-linge", "Réfrigérateurs", "Congélateurs", "Micro-ondes", "Cafetières", "Bouilloires", "Grille-pain", "Robots de cuisine", "Mixeurs", "Friteuses à air", "Ventilateurs", "Climatiseurs"],
  "Décoration": ["Lampes", "Luminaires", "Miroirs", "Tableaux", "Tapis", "Rideaux", "Coussins", "Décorations murales", "Plantes artificielles", "Meubles", "Tables", "Chaises", "Canapés", "Bureaux", "Étagères"],
  "Informatique": ["Ordinateurs portables", "PC gamer", "Ordinateurs de bureau", "Écrans", "Imprimantes", "SSD", "Disques durs", "Cartes graphiques", "Processeurs", "RAM", "Webcams", "Clés USB", "Chargeurs", "Souris", "Claviers"],
  "Téléphones": ["iPhone", "Samsung Galaxy", "Xiaomi", "Coques", "Protections d'écran", "Chargeurs", "Câbles USB-C", "Batteries externes", "Supports de téléphone", "Écouteurs sans fil"],
  "Audio": ["AirPods", "Casques Bluetooth", "Enceintes Bluetooth", "Barres de son", "Microphones", "Écouteurs", "Enceintes de salon"],
  "Photo et vidéo": ["Appareils photo", "Appareils photo numériques", "Objectifs", "Trépieds", "Drones", "Caméras", "Ring lights", "Accessoires vidéo", "Cartes mémoire"],
  "Automobile": ["Aspirateurs de voiture", "Accessoires auto", "Chargeurs", "Supports de téléphone", "Tapis de voiture", "Housses de siège", "Nettoyage", "Outils d'entretien"],
  "Moto et vélo": ["Casques de vélo", "Vélos électriques", "VTT", "Vélos de route", "Accessoires vélo", "Éclairages", "Pompes", "Gants", "Protection"],
  "Beauté": ["Sèche-cheveux", "Lisseurs", "Tondeuses", "Rasoirs électriques", "Brosses", "Miroirs lumineux", "Accessoires de coiffure"],
  "Cuisine": ["Casseroles", "Poêles", "Couteaux de cuisine", "Assiettes", "Verres", "Couverts", "Boîtes de rangement", "Ustensiles", "Machines à café"],
  "Jardin": ["Tondeuses", "Outils de jardinage", "Tuyaux d'arrosage", "Mobilier de jardin", "Barbecues", "Parasols", "Piscines gonflables", "Accessoires de piscine"],
  "Bricolage": ["Perceuses", "Visseuses", "Outils", "Tournevis", "Marteaux", "Boîtes à outils", "Rangement", "Accessoires de bricolage"],
  "Animaux": ["Paniers pour chiens", "Jouets pour chats", "Laisses", "Colliers", "Gamelles", "Arbres à chat", "Accessoires pour animaux"],
  "Bébé et enfant": ["Poussettes", "Sièges auto", "Jouets pour bébé", "Vêtements", "Chambre", "Jeux d'éveil"],
  "Fournitures scolaires": ["Sacs à dos", "Trousses", "Stylos", "Cahiers", "Calculatrices", "Agendas", "Classeurs", "Bureaux", "Lampes de bureau"],
  "Loisirs": ["Livres", "Mangas", "Bandes dessinées", "Jeux de société", "Puzzles", "Cartes à collectionner", "Voyage", "Valises", "Sacs à dos"],
  "Outdoor": ["Tentes", "Sacs de couchage", "Chaussures de randonnée", "Lampes frontales", "Camping", "Gourdes", "Accessoires de randonnée"]
};

const BRANDS_BY_CAT = {
  "LEGO": ["LEGO"],
  "Jouets": ["Playmobil", "Mattel", "Hasbro", "VTech", "Ravensburger"],
  "Jeux vidéo": ["Sony", "Microsoft", "Nintendo", "Logitech", "Razer", "Corsair"],
  "Sport": ["Decathlon", "Wilson", "Babolat", "Adidas", "Nike", "Domyos"],
  "Running": ["Salomon", "Asics", "Nike", "Hoka", "Garmin", "Saucony"],
  "Mode": ["Nike", "Adidas", "Puma", "Asics", "New Balance", "Levi's"],
  "Maison": ["Dyson", "Bosch", "Philips", "Rowenta", "Moulinex", "LG"],
  "Décoration": ["IKEA", "Maisons du Monde", "Philips", "Kave Home", "Atmosphera"],
  "Informatique": ["ASUS", "Apple", "HP", "Lenovo", "Samsung", "Logitech"],
  "Téléphones": ["Apple", "Samsung", "Xiaomi", "Google", "Anker", "Spigen"],
  "Audio": ["Apple", "Sony", "JBL", "Bose", "Sennheiser", "Marshall"],
  "Photo et vidéo": ["Canon", "Sony", "Nikon", "DJI", "GoPro", "SanDisk"],
  "Automobile": ["Michelin", "Bosch", "Black+Decker", "Norauto", "Osram"],
  "Moto et vélo": ["Decathlon", "Rockrider", "Shimano", "Giro", "Kryptonite"],
  "Beauté": ["Dyson", "GHD", "Babyliss", "Braun", "Philips", "Remington"],
  "Cuisine": ["Tefal", "Seb", "WMF", "De'Longhi", "Moulinex", "Zwilling"],
  "Jardin": ["Gardena", "Bosch", "Weber", "Kärcher", "Fiskars", "Intex"],
  "Bricolage": ["Makita", "Bosch", "DeWalt", "Ryobi", "Stanley", "Facom"],
  "Animaux": ["Royal Canin", "Trixie", "Zolux", "Ferplast", "KONG"],
  "Bébé et enfant": ["Cybex", "Bébé Confort", "Chicco", "Joie", "Maxi-Cosi", "VTech"],
  "Fournitures scolaires": ["Eastpak", "Clairefontaine", "BIC", "Casio", "Oxford", "Maped"],
  "Loisirs": ["Samsonite", "Delsey", "Asmodee", "Ravensburger", "Hachette"],
  "Outdoor": ["Quechua", "Salomon", "The North Face", "Petzl", "Garmin", "Coleman"]
};

const COLOR_SETS = {
  "LEGO": ["Modèle Standard", "Édition Collector", "Boîte + Notice"],
  "Téléphones": ["Noir Sidéral", "Titane Naturel", "Bleu Alpin", "Blanc"],
  "Mode": ["Noir", "Blanc", "Rouge", "Bleu Marine"],
  "Running": ["Noir / Neon", "Bleu", "Orange"],
  "default": ["Standard", "Sombre", "Clair"]
};

const slug = s =>
  s.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const images = { byId: {}, bySub: {}, byBrand: {} };

// Génération automatique des clés pour les 23 catégories (sous-catégories + marques + variantes)
for (const [cat, subs] of Object.entries(TAXONOMY)) {
  const variants = COLOR_SETS[cat] || COLOR_SETS.default;
  for (const sub of subs) {
    if (!images.bySub[sub]) images.bySub[sub] = {};
    for (const v of variants) {
      const base = `images/${slug(sub)}-${slug(v)}`;
      images.bySub[sub][v] = [`${base}-face.jpg`, `${base}-profil.jpg`, `${base}-dos.jpg`];
    }
  }
  for (const brand of BRANDS_BY_CAT[cat] || []) {
    if (!images.byBrand[brand]) images.byBrand[brand] = {};
    for (const v of variants) {
      const base = `images/${slug(brand)}-${slug(v)}`;
      images.byBrand[brand][v] = [`${base}-face.jpg`, `${base}-profil.jpg`, `${base}-dos.jpg`];
    }
  }
}

// Conserve ce que tu as déjà mis à la main dans byId si images.json existe déjà
if (fs.existsSync("images.json")) {
  try {
    const old = JSON.parse(fs.readFileSync("images.json", "utf8"));
    images.byId = old.byId || {};
  } catch {}
}

fs.writeFileSync("images.json", JSON.stringify(images, null, 2), "utf8");
console.log(
  `OK: images.json généré (${Object.keys(images.bySub).length} sous-catégories, ${Object.keys(images.byBrand).length} marques).`
);
