// ============================================
// Ma Boîte à Outils JavaScript
// Projet fil rouge — Premiers pas avec JavaScript
// ============================================

// === Configuration ===
const NOM_OUTIL = "Ma Boîte à Outils JavaScript";
const VERSION = "2";
const AUTEUR = "Romain";
const ANNEE = 2026;

let nombreFonctions = 51 ;
console.log(`
╔══════════════════════════════════════════╗
║   ${NOM_OUTIL} v${VERSION}
║   Par ${AUTEUR} — ${ANNEE}
╠══════════════════════════════════════════╣
║   Tapez aide() pour voir les fonctions
║   ${nombreFonctions} fonction(s) disponible(s)
╚══════════════════════════════════════════╝
`);

// déclaration des variables
const total = 170;
const valeur = 20;
const poids = 106;
const taille = 1.83;
const mot = "maison";
const lignes = 5;
const base = 2;
const exposant = 10;
const nombre = 8;
const n = 7;
const age = 18;
const motDePasse = "password";
const celsius = 35;
const fahrenheit = 95;
const tableauA = [15, 12, 18, 9, 14];
const tableauB = [20, 20, 20];
const tableauC = [3, 7, 2, 9, 1];
const tableauD = [1, 2, 3, 4, 5, 6];
const tableauE = [7, 14, 21, 28];
const tableauF = [5, -3, 8, -1, 12, 0, -7, 3];
const tableauteste = tableauF; //ou autre tableau
const obj1 = { couleur: "rouge", marque: "renault", annee: 1956 };
const obj2 = { Nom: "Jean", Age: 50, membre: true };
// Appel avant la déclaration de creerContact
const contact = creerContact("John Doe", "John-Doe@mail.fr", "07 00 00 00 00");
const note = 17;
const prenom = "John";
const ageMinimum = 18;
const personnes = [
  { nom: "Dupont", prenom: "Clara", age: 25 },
  { nom: "Martin", prenom: "Lucas", age: 17 },
  { nom: "Durand", prenom: "Emma", age: 30 },
  { nom: "Petit", prenom: "Leo", age: 15 },
  { nom: "Robert", prenom: "Julie", age: 22 },
];
const prixBruts = [9.999, 45.5, 120, 3.1, 79.995];
const equipe = [
  { nom: "Clara", role: "dev", experience: 3 },
  { nom: "Lucas", role: "designer", experience: 1 },
  { nom: "Emma", role: "dev", experience: 5 },
  { nom: "Hugo", role: "chef", experience: 8 },
];
const mesNombres = [5, -3, 12, 0, -7, 8];
const nombresPositifs = [1, 5, 12, 3, 8];
const contacts = [
  { nom: "Alice", email: "alice@mail.com", telephone: "0612345678" },
  { nom: "Bob", email: "", telephone: "0698765432" },
  { nom: "Charlie", email: "charlie@mail.com", telephone: "0611223344" },
];
const ordre = "croissant";
const texteTest = "  Bonjour   LE   Monde  "
const carnetsContacts = [
  { prenom: "John", nom: "Doe", telephone: "02 00 00 00 00",age: 28,email: "john.doe@zmail.fr",ville: "Traverse"},
  { prenom: "Claire",nom: "Martin",telephone: "06 01 02 03 04",age: 35,email: "claire.martin@zmail.fr" ,ville: "Orleans"},
  { prenom: "Lucas", nom: "Bernard", telephone: "07 08 09 10 11",age: 41, email: "lucas.bernard@zmail.fr", ville: "Orleans"},
];
const villeRecherchee = "Orleans";

// ============================================
// FONCTIONS — CALCUL (Fiche 3)
// ============================================

// Convertit des degrés Celsius en Fahrenheit
const convertirCelsiusEnFahrenheit = (celsius) => (celsius * 9) / 5 + 32;

// Convertit des degrés Fahrenheit en Celsius
const convertirfahrenheitEnCelsius = (fahrenheit) =>
  ((fahrenheit - 32) * 5) / 9;

// Calcule un pourcentage : (valeur / total) * 100
const calculerPourcentage = (valeur, total) => (valeur / total) * 100;

// Calcule l'IMC (Indice de Masse Corporelle)
const calculerIMC = (poids, taille) => {
  return Math.round((poids / (taille * taille)) * 100) / 100;
};

// ============================================
// FONCTIONS — CONDITIONS
// ============================================

// Renvoie la valeur absolue d'un nombre (toujours positive)
const valeurAbsolue = (n) => (n < 0 ? -n : n);

// Vérifie si un nombre est pair
const verifierParite = (n) => n % 2 === 0;

// Catégorise un âge en tranche de vie
const categoriserAge = (age) => {
  if (age < 12) {
    return "enfant";
  } else if (age < 18) {
    return "adolescent";
  } else if (age < 65) {
    return "adulte";
  } else {
    return "senior";
  }
};

// Évalue la force d'un mot de passe selon sa longueur
const forceMdp = (motDePasse) => {
  const longueur = motDePasse.length;
  if (longueur < 6) {
    return "faible";
  } else if (longueur < 10) {
    return "moyen";
  } else {
    return "fort";
  }
};

// ============================================
// FONCTIONS — BOUCLE FOR
// ============================================

// Affiche la table de multiplication d'un nombre
const genererTableMultiplication = (nombre) => {
  let calcul = "";
  for (let i = 1; i <= 10; i++) {
    calcul += `${nombre}x${i}=${nombre * i}\n`;
  }
  return calcul;
};

// Compte les voyelles dans un mot
function compterVoyelles(mot) {
  const voyelles = "aeiouyAEIOUY";
  let compteur = 0;
  for (let i = 0; i < mot.length; i++) {
    if (voyelles.includes(mot[i])) {
      compteur++;
    }
  }
  return compteur;
}

// Affiche un motif d'étoiles en triangle
function motifEtoiles(lignes) {
  for (let i = 1; i <= lignes; i++) {
    let ligne = "";
    for (let j = 0; j < i; j++) {
      ligne += "*";
    }
    console.log(ligne);
  }
}

// ============================================
// FONCTIONS — BOUCLE WHILE
// ============================================

// Affiche le FizzBuzz de 1 à n
function jouerFizzBuzz(n) {
  let nbreFizzBuzz = 1;

  while (nbreFizzBuzz <= n) {
    if (nbreFizzBuzz % 3 === 0 && nbreFizzBuzz % 5 === 0) {
      console.log("FizzBuzz");
    } else if (nbreFizzBuzz % 3 === 0) {
      console.log("Fizz");
    } else if (nbreFizzBuzz % 5 === 0) {
      console.log("Buzz");
    } else console.log(nbreFizzBuzz);
    nbreFizzBuzz++;
  }
}

// Calcule la puissance d'un nombre sans utiliser **
function puissance(base, exposant) {
  let resultat = 1;
  let compteur = 0;
  while (compteur < exposant) {
    resultat = resultat * base;
    compteur++;
  }
  return resultat;
}

// ============================================
// FONCTIONS — TABLEAUX
// ============================================

// Calcule la moyenne d'un tableau de notes
// Choix : for...of car on n'a pas besoin de l'index, juste des valeurs
const calculerMoyenne = (tableau) => {
  let somme = 0;
  for (const element of tableau) {
    somme += element;
  }
  return somme / tableau.length;
};


// Trouve la valeur maximale d'un tableau
// Choix : for...of car on compare les valeurs, pas besoin de l'index
const trouverMaximum = (tableau) => {
  let max = tableau[0];
  for (const element of tableau) {
    if (element > max) {
      max = element;
    }
  }
  return max;
};



// Trouve la valeur minimale d'un tableau
function trouverMinimum(tableau) {
  let minimum = tableau[0];
  for (let i = 1; i < tableau.length; i++) {
    if (tableau[i] < minimum) {
      minimum = tableau[i];
    }
  }
  return minimum;
}

// Filtre les Nombres pairs d'un tableau
function filtrerNombrePairs(tableau) {
  let nombresPairs = [];

  for (let i = 0; i < tableau.length; i++) {
    if (tableau[i] % 2 === 0) {
      nombresPairs.push(tableau[i]);
    }
  }
  return nombresPairs;
}

// ============================================
// FONCTIONS — OBJETS
// ============================================

// Crée un objet contact à partir des informations fournies
function creerContact(nom, email, telephone) {
  const contact = {
    nom: nom,
    email: email,
    telephone: telephone,
    dateCreation: 2026,
  };
  return contact;
}

// Affiche les propriétés d'un contact formatées dans la console
function afficherContact(contact) {
  console.log("╔══════════════════════════════════╗");
  console.log("║       FICHE DE CONTACT           ║");
  console.log("╠══════════════════════════════════╣");
  for (let cle in contact) {
    console.log(`${cle}:${contact[cle]}`);
  }
  console.log("╚══════════════════════════════════╝");
}

// Fusionne deux objets en un seul (copie les propriétés avec for...in)
function fusionnerObjets(obj1, obj2) {
  const fusion = {};
  for (let cle in obj1) {
    fusion[cle] = obj1[cle];
  }
  for (let cle in obj2) {
    fusion[cle] = obj2[cle];
  }
  return fusion;
}

// ============================================
// FONCTION AIDE
// ============================================

function aide() {
  console.log(`
╔══════════════════════════════════════════╗
║   ${NOM_OUTIL} v${VERSION}
║   ${nombreFonctions} fonctions disponibles
╠══════════════════════════════════════════╣
║ 📐 CALCUL (Fiche 3)
║   • convertirCelsiusEnFahrenheit(celsius)
║   • convertirfahrenheitEnCelsius(fahrenheit)
║   • calculerPourcentage(valeur, total)
║   • calculerIMC(poids, taille)
║
║  🔀 CONDITIONS (Fiche 4)
║   • valeurAbsolue(n)
║   • verifierParite(nombre)
║   • categoriserAge(age)
║   • forceMdp(motDePasse)
║
║  🔁 BOUCLE FOR (Fiche 5)
║   • genererTableMultiplication(nombre)
║   • compterVoyelles(mot)
║   • motifEtoiles(lignes)
║
║  🔄 BOUCLE WHILE (Fiche 6)
║   • jouerFizzBuzz(n)
║   • puissance(base, exposant)
║
║  📋 TABLEAUX (Fiche 8)
║   • calculerMoyenne(tableauteste)
║   • trouverMaximum(tableauteste)
║   • trouverMinimum(tableauteste)
║   • filtrerNombrePairs(tableauteste)
║
║  🪪 OBJETS (Fiche 9)
║   • creerContact(nom, email, telephone)
║   • afficherContact(contact)
║   • fusionnerObjets(obj1, obj2)
║
║  🔀 SWITCH & BOUCLES AVANCÉES (Fiche 1)
║   • convertirNote(note)
║   • lancerMenu()
║
║  ⚡ FONCTIONS FLÉCHÉES
║   • estNegatif(n)
║   • carre(n)
║   • cube(n)
║   • initialiser(prenom)
║
║   🔁 FOREACH & FOR...OF (Fiche 3)
║   • afficherTableauFormate(tableau, titre)
║   • compterOccurrences(tableau, valeur)
║
║    🗺️ MAP & FILTER (Fiche 4)
║   • doublerTableau(tableau)
║   • extraireNoms(personnes)
║   • formaterPrix(tableau)
║   • garderPositifs(tableau)
║   • filtrerParCritere(personnes, ageMinimum)
║   • nomsDesMajeurs(personnes)
║
║
║   🔎 RECHERCHE, VÉRIFICATION & TRI (Fiche 5)
║   • trouverParNom(equipe, "Emma")
║   • trouverIndex(mesNombres, -3)
║   • contientNegatif(mesNombres)
║   • tousPositifs(nombresPositifs)
║   • tousComplets(contacts)
║   • trierNombres(mesNombres, ordre)
║
║   🔤 MANIPULATION DE CHAINES (Fiche 6)
║   • compterMots(texte)
║   • capitaliserMots(texte)
║   • inverserChaine(texte)
║   • nettoyerTexte(texte)
║
║   📒 CARNET DE CONTACTS
║   • ajouterContactCarnet(prenom, nom, telephone, email, ville)
║   • afficherContactsCarnet()
║   • afficherDetailsContactCarnet(i)
║   • compterContactsParVille(ville)
║
║   📇 CARNET DE CONTACTS — FONCTIONS AVANCÉES
║   • rechercherContact(contacts, nom)
║   • filtrerParVille(contacts, ville)
║   • trierParAge(contacts, ordre)
║   • afficherAnnuaire(contacts)
║   • statistiquesContacts(contacts)
║
╚══════════════════════════════════════════╝
`);
}

// ============================================
// FONCTIONS — COMPLEMENTS SYNTAXE (Fiche 1)
// ============================================

/**
 * Convertit une note numerique (0-20) en appréciation lettre
 * @param {number} note — Note entre 0 et 20
 * @return {string} Appréciation au format "Lettre - Texte"
 */

function convertirNote(note) {
  let appreciation = "";
  switch (true) {
    case note < 0 || note > 20:
      appreciation = "Note invalide (doit être entre 0 et 20)";
      break;

    case note >= 16 && note <= 20:
      appreciation = "A - Excellent";
      break;

    case note >= 14:
      appreciation = " B - très bien";
      break;

    case note >= 12:
      appreciation = " C - bien";
      break;

    case note >= 10:
      appreciation = "D - Passable";
      break;

    case note >= 0:
      appreciation = "F - Insuffisant";
      break;

    default:
      appreciation = "Note invalide (doit etre entre 0 et 20)";
  }
  return `Votre note est de ${note} : ${appreciation} !`;
}

// ============================================
// FONCTIONS REFACTORISEES EN ARROW FUNCTIONS
// ============================================

// vérifie si le nombre est négatif
const estNegatif = (n) => n < 0;

// c le carré du nombre
const carre = (n) => n * n;

// Calcul le cube du nombre
const cube = (n) => n * n * n;

// Retourne la première lettre du mot en majuscule
const initialiser = (prenom) => prenom[0].toUpperCase();

// ============================================
// FONCTIONS  AVEC forEach/for...of (Fiche 3)
// ============================================


//  Affiche un tableau formaté
// Choix : forEach car on a besoin de l'index pour la numerotation
const afficherTableauFormate = (tableau, titre) => {
  const largeur = 22;  // Largeur interieure de la boite
  const bordureH = "─".repeat(largeur);

  // Centrer le titre
  const espaces = largeur - titre.length;
  const gauche = Math.floor(espaces / 2);
  const titreCentre = " ".repeat(gauche) + titre + " ".repeat(largeur - gauche - titre.length);

  console.log(`┌${bordureH}┐`);
  console.log(`│${titreCentre}│`);
  console.log(`├${bordureH}┤`);

  // Afficher chaque element avec son numero
  tableau.forEach((element, index) => {
    const ligne = `${index + 1}. ${element}`;
    console.log(`│ ${ligne.padEnd(largeur - 1)}│`);
  });

  console.log(`└${bordureH}┘`);
  console.log(`(${tableau.length} elements)`);
};

// Compte les occurrences d'une valeur dans un tableau
// Choix : for...of car on compare chaque element a la valeur cherchee
const compterOccurrences = (tableau, valeur) => {
  let compteur = 0;
  for (const element of tableau) {
    if (element === valeur) {
      compteur++;
    }
  }
  return compteur;
};

// ============================================
// FONCTIONS — MAP & FILTER
// ============================================

// Double chaque valeur d'un tableau
function doublerTableau(tableau) {
  const doubler = tableau.map((element) => element * 2);
  return doubler;
}

// Extrait les noms complets d'un tableau de personnes
function extraireNoms(personnes) {
  const prenomNom = personnes.map(
    (element) => `${element.prenom} ${element.nom}`,
  );
  return prenomNom;
}

// Formate un tableau de prix en EUR
function formaterPrix(tableau) {
  const affichage = tableau.map((element) => `${element.toFixed(2)} EUR`);
  return affichage;
}

// Garde uniquement les nombres strictement positifs
function garderPositifs(tableau) {
  const triPositif = tableau.filter((element) => element > 0);
  return triPositif;
}

// Filtre les personnes selon un âge minimum
function filtrerParCritere(personnes, ageMinimum) {
  const triPersonneAge = personnes.filter(
    (element) => element.age >= ageMinimum,
  );
  return triPersonneAge;
}

// Récupère les prénoms des personnes majeures
function nomsDesMajeurs(personnes) {
  const estMajeur = personnes.filter((element) => element.age >= 18);
  const personnesMajeur = estMajeur.map((element) => element.prenom);
  return personnesMajeur;
}

// ============================================
// FONCTIONS — RECHERCHE, VERIFICATION, TRI (Fiche 5)
// ============================================

// Trouve un objet par son nom dans un tableau d'objets
const trouverParNom = (tableau, nom) => tableau.find((t) => t.nom === nom);

// Trouve l'index d'une valeur dans un tableau de nombres
const trouverIndex = (tableau, valeur) =>
  tableau.findIndex((v) => v === valeur);

// Vérifie si un tableau contient au moins un nombre négatif
const contientNegatif = (tableau) => tableau.some((n) => n < 0);

// Vérifie si tous les nombres d'un tableau sont positifs (> 0)
const tousPositifs = (tableau) => tableau.every((t) => t > 0);

// Vérifie si tous les contacts ont les 3 propriétés remplies (non vides)
const tousComplets = (contacts) =>
  contacts.every(
    (c) => c.nom != "" && c.email != "" && c.telephone != "",
  );

// Trie un tableau de nombres en croissant ou décroissant sans modifier l'original
const trierNombres = (tableau, ordre) =>
  [...tableau].sort((a, b) => {
    if (ordre === "croissant") {
      return a - b;
    } else if (ordre === "decroissant") {
      return b - a;
    }
  });

// ============================================
// FONCTIONS — MANIPULATION DE CHAINES (Fiche 6)
// ============================================

/**
 * Compte le nombre de mots dans un texte
 * @param {string} texte — Le texte a analyser
 * @return {number} Le nombre de mots
 */
const compterMots = (texte) => {
  const nettoye = texte.trim();
  if (nettoye.length === 0) {
    return 0;
  }
  const morceaux = nettoye.split(" ");
  let compteur = 0;
  for (let i = 0; i < morceaux.length; i++) {
    if (morceaux[i] !== "") {
      compteur++;
    }
  }
  return compteur;
};

/**
 * Met la premiere lettre de chaque mot en majuscule, le reste en minuscules
 * @param {string} texte — Le texte a capitaliser
 * @return {string} Le texte avec chaque mot capitalise
 */
const capitaliserMots = (texte) => {
  const mots = texte.split(" ");
  const resultat = [];
  for (let i = 0; i < mots.length; i++) {
    const mot = mots[i];
    if (mot.length === 0) {
      resultat.push(mot); // Garder les chaines vides (espaces multiples)
    } else {
      const premiere = mot[0].toUpperCase();
      const reste = mot.slice(1).toLowerCase();
      resultat.push(premiere + reste);
    }
  }
  return resultat.join(" ");
};

/**
 * Inverse l'ordre des caracteres d'une chaine
 * @param {string} texte — La chaine a inverser
 * @return {string} La chaine inversee
 */
const inverserChaine = (texte) => {
  const caracteres = texte.split(""); // ["B", "o", "n", "j", "o", "u", "r"]
  const inverse = [];
  for (let i = caracteres.length - 1; i >= 0; i--) {
    inverse.push(caracteres[i]);
  }
  return inverse.join(""); // "ruojnoB"
};

/**
 * Nettoie un texte : trim, minuscules, espaces multiples → un seul espace
 * @param {string} texte — Le texte a nettoyer
 * @return {string} Le texte nettoye
 */
const nettoyerTexte = (texte) => {
  const morceaux = texte.trim().toLowerCase().split(" ");
  const motsFiltres = [];
  for (let i = 0; i < morceaux.length; i++) {
    if (morceaux[i] !== "") {
      motsFiltres.push(morceaux[i]);
    }
  }
  return motsFiltres.join(" ");
};

// ============================================
// FONCTIONS — CARNET DE CONTACTS
// ============================================

// Ajoute un nouveau contact au tableau carnetsContacts
const ajouterContactCarnet = (prenom, nom, telephone, email, ville) => {
  carnetsContacts.push({ prenom, nom, telephone, email, ville });
  return carnetsContacts;
};

// Affiche la liste de tous les contacts de façon formatée
const afficherContactsCarnet = () =>
  carnetsContacts.forEach((element) =>
    console.log(
      `${element.prenom} ${element.nom} - ${element.ville} - ${element.telephone}`,
    ),
  );

// Affiche toutes les informations d'un contact selon son index
const afficherDetailsContactCarnet = (i) => {
  if (i < 0 || i >= carnetsContacts.length) {
    console.log("Index invalide !");
    return;
  }
  console.log(`--- Fiche contact n°${i + 1} ---`);
  console.log(`Prenom : ${carnetsContacts[i].prenom}`);
  console.log(`Nom : ${carnetsContacts[i].nom}`);
  console.log(`Telephone : ${carnetsContacts[i].telephone}`);
  console.log(`Email : ${carnetsContacts[i].email}`);
  console.log(`Ville : ${carnetsContacts[i].ville}`);
  console.log(`---------------------------`);
};

// Compte le nombre de contacts dans une ville donnée
const compterContactsParVille = (ville) => {
  let compteur = 0;
  carnetsContacts.forEach((element) => {
    if (element.ville === ville) {
      compteur += 1;
    }
  });
  return compteur;
};

// Recherche un contact par nom (insensible à la casse) avec .find()
const rechercherContact = (tableau, nom) => {
  let trouve = tableau.find((n) => n.nom.toLowerCase() === nom.toLowerCase());
  if (trouve === undefined) {
    trouve = "Contact non trouvé";
  }
  return trouve;
};

// Filtre les contacts d'une ville donnée (insensible à la casse) avec .filter()
const filtrerParVille = (contacts, ville) =>
  contacts.filter((f) => f.ville.toLowerCase() === ville.toLowerCase());

// Trie les contacts par âge ("croissant" ou "decroissant") sans muter l'original
const trierParAge = (contacts, ordre) =>
  [...contacts].sort((a, b) => {
    if (ordre === "croissant") {
      return a.age - b.age;
    } else if (ordre === "decroissant") {
      return b.age - a.age;
    }
  });

// Affiche un annuaire formaté trié par nom sans modifier l'original
const afficherAnnuaire = (contacts) =>
  [...contacts]
    .sort((a, b) => a.nom.localeCompare(b.nom))
    .map(
      (formater) =>
        `${formater.nom.toUpperCase()} ${formater.prenom} — ${formater.ville} (${formater.age} ans)`,
    );

// Affiche les statistiques d'un carnet de contacts
function statistiquesContacts(contacts) {
  // Nombre total
  const totalNbre = contacts.length;

  // Age moyen
  let totalAge = 0;
  for (const element of contacts) {
    totalAge = element.age + totalAge;
  }

  // liste ville
  const tableauVille = contacts.map((v) => v.ville);

  // Ville la plus representee
  const totaux = {};
  tableauVille.forEach((v) => {
    if (totaux[v] === undefined) {
      totaux[v] = 1;
    } else totaux[v] += 1;
  });

  let meilleurVille = "";
  let meilleurScore = 0;

  for (let cle in totaux) {
    if (meilleurScore < totaux[cle]) {
      meilleurScore = totaux[cle];
      meilleurVille = cle;
    }
  }

  console.log(
    `Total : ${totalNbre} | Moyenne : ${(totalAge / totalNbre).toFixed(2)} | Villes : ${Object.keys(totaux).join(", ")} | Top ville : ${meilleurVille} (${meilleurScore})`,
  );
}


// ============================================
// MENU INTERACTIF
// ============================================

/**
 * Lance le menu interactif de la boite a outils
 * Utilise do...while pour boucler et switch pour les choix
 */

function lancerMenu() {
  let choix;
  do {
    console.log("\n=== MA BOITE A OUTILS v2 ===");
    console.log("1. Calculer une moyenne");
    console.log("2. Trouver le maximum d'un tableau");
    console.log("3. Trouver le minimum d'un tableau");
    console.log("4. Convertir une note en appréciation");
    console.log("5. Tester si un nombre est pair");
    console.log("6. Convertit des degrés Celsius en Fahrenheit");
    console.log("7. Calcule un pourcentage ");
    console.log("8. Calcule l'IMC (Indice de Masse Corporelle)");
    console.log("9. Catégorise un âge en tranche de vie ");
    console.log("10.Évalue la force d'un mot de passe selon sa longueur");
    console.log("11.Affiche la table de multiplication d'un nombre");
    console.log("12.Compte les voyelles dans un mot");
    console.log("13.Affiche un motif d'étoiles en triangle");
    console.log("14.Affiche le FizzBuzz de 1 à n");
    console.log("15.Calcule la puissance d'un nombre sans utiliser **");
    console.log("16.Crée un objet contact à partir des informations fournies");
    console.log("17.Affiche les propriétés d'un contact formatées dans la console",);
    console.log("18.Fusionne deux objets en un seul (copie les propriétés avec for...in)",);
    console.log("19.Filtre les nombres pairs d'un tableau");
    console.log("20.Convertit des degrés Fahrenheit en Celsius");
    console.log("21.Vérifie si le nombre est négatif");
    console.log("22.Calcul du carré du nombre");
    console.log("23.Calcul du cube du nombre");
    console.log("24.Retourne la première lettre du mot en majuscule");
    console.log("25.Compte les occurrences d'une valeur dans un tableau")
    console.log("26.Affiche un tableau formaté")
    console.log("27.Double chaque valeur d'un tableau");
    console.log("28.Extrait les noms complets d'un tableau de personnes");
    console.log("29.Formate un tableau de prix en EUR");
    console.log("30.Garde uniquement les nombres strictement positifs");
    console.log("31.Filtre les personnes selon un âge minimum");
    console.log("32.Récupère les prénoms des personnes majeures");
    console.log("33.Trouve un objet par son nom dans un tableau");
    console.log("34.Trouve l'index d'une valeur dans un tableau");
    console.log("35.Vérifie si un tableau contient au moins un négatif");
    console.log("36.Vérifie si tous les nombres sont positifs (> 0)");
    console.log("37.Vérifie si tous les contacts sont complets");
    console.log("38.Trie un tableau de nombres (croissant / decroissant)");
    console.log("39.Compte le nombre de mots dans un texte");
    console.log("40.Met la première lettre de chaque mot en majuscule");
    console.log("41.Inverse l'ordre des caractères d'une chaîne");
    console.log("42.Nettoie un texte (espaces, casse, espaces multiples)");
    console.log("43.Ajoute un contact au carnet de contacts");
    console.log("44.Affiche tous les contacts du carnet");
    console.log("45.Affiche les détails d'un contact du carnet (index 0)");
    console.log("46.Compte les contacts d'une ville donnée");
    console.log("47.Recherche un contact par nom");
    console.log("48.Filtre les contacts d'une ville");
    console.log("49.Trie les contacts par âge");
    console.log("50.Affiche l'annuaire trié par nom");
    console.log("51.Affiche les statistiques des contacts");
    console.log("0. Quitter");
    console.log("============================");

    choix = Number(prompt("Votre choix de fonction à tester :"));

    switch (choix) {
      case 1:
        // Calcule la moyenne d'un tableau de notes
        const moyenneNotes = calculerMoyenne(tableauteste);
        console.log(`La moyenne de l'élève est : ${moyenneNotes}`);
        break;

      case 2:
        // Trouve la valeur maximale d'un tableau
        let nbreMaximum = trouverMaximum(tableauteste);
        console.log(`Le nbre maximum est : ${nbreMaximum}`);
        break;

      case 3:
        // Trouve la valeur minimale d'un tableau
        let nbreMinimum = trouverMinimum(tableauteste);
        console.log(`Le nbre minimum est : ${nbreMinimum}`);
        break;

      case 4:
        // Donne l'appréciation d'une note
        let conversion = convertirNote(note);
        console.log(conversion);
        break;

      case 5:
        // Vérifie si un nombre est pair
        console.log(`Le nombre ${n} est il pair ? =>  ${verifierParite(n)}`);
        break;

      case 6:
        // Convertit des degrés Celsius en Fahrenheit
        let temperatureFahrenheit = convertirCelsiusEnFahrenheit(celsius);
        console.log("Température en °F = " + temperatureFahrenheit);
        break;

      case 7:
        // Calcule un pourcentage : (valeur / total) * 100
        let pourcentage = calculerPourcentage(valeur, total);
        console.log(`${valeur}% de ${total} = ${pourcentage}`);
        break;

      case 8:
        // Calcule l'IMC (Indice de Masse Corporelle)
        let IMC = calculerIMC(poids, taille);
        let plageNormal = IMC >= 18.5 && IMC <= 25;
        console.log(
          `Votre IMC est de ${IMC} . Etes vous dans la plage normale ? => ${plageNormal} `,
        );
        break;

      case 9:
        // Catégorise un âge en tranche de vie
        console.log(
          "Cette personne est classée dans la catégorie : " +
            categoriserAge(age),
        );
        break;

      case 10:
        // Évalue la force d'un mot de passe selon sa longueur
        console.log(
          "La force de votre mot de passe est : " + forceMdp(motDePasse),
        );
        break;

      case 11:
        // Affiche la table de multiplication d'un nombre
        let table = genererTableMultiplication(nombre);
        console.log(table);
        break;

      case 12:
        // Compte les voyelles dans un mot
        console.log(
          "Nombre de voyelles dans votre mot : " + compterVoyelles(mot),
        );
        break;

      case 13:
        // Affiche un motif d'étoiles en triangle
        motifEtoiles(lignes);
        break;

      case 14:
        // Affiche le FizzBuzz de 1 à n
        jouerFizzBuzz(n);
        break;

      case 15:
        // Calcule la puissance d'un nombre sans utiliser **
        let resultat = puissance(base, exposant);
        console.log(
          `Le résultat de ${base} puissance ${exposant} est : ${resultat}`,
        );
        break;

      case 16:
        // Crée un objet contact à partir des informations fournies
        console.log(contact);
        break;

      case 17:
        // Affiche les propriétés d'un contact formatées dans la console
        afficherContact(contact);
        break;

      case 18:
        // Fusionne deux objets en un seul (copie les propriétés avec for...in)
        let objetFusionne = fusionnerObjets(obj1, obj2);
        console.log(objetFusionne);
        break;

      case 19:
        // Filtre les nombres pairs d'un tableau
        let nombrePairFiltre = filtrerNombrePairs(tableauteste);
        console.log(`Les nbres pairs du tableau sont : ${nombrePairFiltre}`);
        break;

      case 20:
        // Convertit des degrés Fahrenheit en Celsius
        let temperatureCelsius = convertirfahrenheitEnCelsius(fahrenheit);
        console.log("Température en °C = " + temperatureCelsius);
        break;

      case 21:
        // vérifie si le nombre est négatif
        console.log(`le nombre ${n} est il négatif? => ${estNegatif(n)}`);
        break;

      case 22:
        // Calcul le carré du nombre
        console.log(`le carré de ${n} est ${carre(n)}`);
        break;

      case 23:
        // Calcul le cube du nombre
        console.log(`le cube de ${n} est ${cube(n)}`);
        break;

      case 24:
        // Retourne la première lettre du mot en majuscule
        console.log(`La 1ere lettre de ${prenom} est ${initialiser(prenom)}`);
        break;

      case 25 :
        // Compte les occurrences d'une valeur dans un tableau
        console.log(compterOccurrences(tableauteste, valeur));
        break;

      case 26 :
        // Affiche un tableau formaté
        console.log("\n--- Test afficherTableauFormate ---");
        afficherTableauFormate(["HTML", "CSS", "JavaScript"], "Mes compétences");
        break;

        case 27:
        // Double chaque valeur d'un tableau
        console.log(doublerTableau(tableauF));
        break;

      case 28:
        // Extrait les noms complets d'un tableau de personnes
        console.log(extraireNoms(personnes));
        break;

      case 29:
        // Formate un tableau de prix en EUR
        console.log(formaterPrix(prixBruts));
        break;

      case 30:
        // Garde uniquement les nombres strictement positifs
        console.log(garderPositifs(tableauF));
        break;

      case 31:
        // Filtre les personnes selon un âge minimum
        console.log(filtrerParCritere(personnes, ageMinimum));
        break;

      case 32:
        // Récupère les prénoms des personnes majeures
        console.log(nomsDesMajeurs(personnes));
        break;

      case 33:
        // Trouve un objet par son nom dans un tableau
        console.log(trouverParNom(equipe, "Emma"));
        break;

      case 34:
        // Trouve l'index d'une valeur dans un tableau
        console.log(trouverIndex(mesNombres, -3));
        break;

      case 35:
        // Vérifie si un tableau contient au moins un négatif
        console.log(contientNegatif(mesNombres));
        break;

      case 36:
        // Vérifie si tous les nombres sont positifs (> 0)
        console.log(tousPositifs(nombresPositifs));
        break;

      case 37:
        // Vérifie si tous les contacts sont complets
        console.log(tousComplets(contacts));
        break;

      case 38:
        // Trie un tableau de nombres (croissant / decroissant)
        console.log(trierNombres(mesNombres, ordre));
        break;

      case 39:
        // Compte le nombre de mots dans un texte
        console.log(compterMots(texteTest));
        break;

      case 40:
        // Met la première lettre de chaque mot en majuscule
        console.log(capitaliserMots(texteTest));
        break;

      case 41:
        // Inverse l'ordre des caractères d'une chaîne
        console.log(inverserChaine(texteTest));
        break;

      case 42:
        // Nettoie un texte (espaces, casse, espaces multiples)
        console.log(nettoyerTexte(texteTest));
        break;
         case 43:
        // Ajoute un contact au carnet de contacts
        console.log(
          ajouterContactCarnet(
            "Hugo",
            "Martin",
            "06 55 44 33 22",
            "hugo@email.com",
            "Bordeaux",
          ),
        );
        break;

      case 44:
        // Affiche tous les contacts du carnet
        afficherContactsCarnet();
        break;

      case 45:
        // Affiche les détails d'un contact du carnet
        afficherDetailsContactCarnet(0);
        break;

      case 46:
        // Compte les contacts dans une ville donnée
        console.log(compterContactsParVille(villeRecherchee));
        break;

      case 47:
        // Recherche un contact par nom
        console.log(rechercherContact(carnetsContacts, "martin"));
        break;

      case 48:
        // Filtre les contacts d'une ville
        console.log(filtrerParVille(carnetsContacts, villeRecherchee));
        break;

      case 49:
        // Trie les contacts par âge
        console.log(trierParAge(carnetsContacts, ordre));
        break;

      case 50:
        // Affiche l'annuaire trié par nom
        console.log(afficherAnnuaire(carnetsContacts));
        break;

      case 51:
        // Affiche les statistiques des contacts
        statistiquesContacts(carnetsContacts);
        break;


      case 0:
        // Arrête la boucle quand l'utilisateur saisit 0
      console.log("Fermeture de la boîte à outils.");
      break;

      default:
        console.log("Choix invalide, veuillez réessayer.");
    }
  } while (choix !== 0);
}

// ------------Test Fonctions-------

// === Lancer le menu ===
// Decommentez la ligne suivante pour tester :
// lancerMenu();


