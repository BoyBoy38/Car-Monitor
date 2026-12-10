const VEHICULES = [
  {
    id: "bmw-serie2-f22-m235i",
    marque: "BMW",
    modele: "Série 2",
    version: "M235i",
    generation: "F22",
    anneeMin: 2014,
    anneeMax: 2015,
    caracteristiques: {
      "0-100 km/h": "5,2 s",
      "1000 m DA": "24,2 s",
      "Poids": "1 515 kg",
      "Longueur": "4 454 mm",
      "Largeur": "1 854 mm",
      "Puissance": "326 ch"
    },
    equipements: ["Boîte manuelle 6 rapports", "Différentiel M", "Sièges sport", "Jantes 18 pouces", "GPS Professional", "Climatisation automatique", "Radar de recul"],
    coteActuelle: 29500,
    historiqueCote: [
      { annee: 2021, prix: 39500 },
      { annee: 2022, prix: 37000 },
      { annee: 2023, prix: 33500 },
      { annee: 2024, prix: 31000 },
      { annee: 2025, prix: 29500 }
    ]
  },
  {
    id: "bmw-serie2-f22-m240i",
    marque: "BMW",
    modele: "Série 2",
    version: "M240i",
    generation: "F22",
    anneeMin: 2015,
    anneeMax: 2020,
    caracteristiques: {
      "0-100 km/h": "4,6 s",
      "1000 m DA": "23,4 s",
      "Poids": "1 535 kg",
      "Longueur": "4 454 mm",
      "Largeur": "1 854 mm",
      "Puissance": "340 ch"
    },
    equipements: ["Boîte automatique 8 rapports", "xDrive (traction intégrale)", "Suspension M adaptative", "Jantes 19 pouces", "Phares LED", "GPS Professional", "Sièges chauffants"],
    coteActuelle: 33500,
    historiqueCote: [
      { annee: 2021, prix: 42500 },
      { annee: 2022, prix: 40500 },
      { annee: 2023, prix: 37500 },
      { annee: 2024, prix: 35200 },
      { annee: 2025, prix: 33500 }
    ]
  },
  {
    id: "peugeot-208-i-gt-line-130",
    marque: "Peugeot",
    modele: "208",
    version: "GT Line 1.2 PureTech 130",
    generation: "I",
    anneeMin: 2019,
    anneeMax: 2023,
    caracteristiques: {
      "0-100 km/h": "8,8 s",
      "1000 m DA": "30,5 s",
      "Poids": "1 120 kg",
      "Longueur": "4 045 mm",
      "Largeur": "1 745 mm",
      "Puissance": "130 ch"
    },
    equipements: ["Boîte manuelle 6 rapports", "Écran tactile 10 pouces", "Apple CarPlay / Android Auto", "Régulateur adaptatif", "Aide au stationnement", "Jantes alliage 17 pouces"],
    coteActuelle: 13900,
    historiqueCote: [
      { annee: 2021, prix: 17500 },
      { annee: 2022, prix: 16800 },
      { annee: 2023, prix: 15600 },
      { annee: 2024, prix: 14600 },
      { annee: 2025, prix: 13900 }
    ]
  },
  {
    id: "peugeot-208-i-gti-30th",
    marque: "Peugeot",
    modele: "208",
    version: "GTi 30th",
    generation: "I",
    anneeMin: 2015,
    anneeMax: 2019,
    caracteristiques: {
      "0-100 km/h": "6,8 s",
      "1000 m DA": "26,9 s",
      "Poids": "1 160 kg",
      "Longueur": "3 962 mm",
      "Largeur": "1 739 mm",
      "Puissance": "200 ch"
    },
    equipements: ["Boîte manuelle 5 rapports", "Différentiel autobloquant", "Sièges baquets", "Jantes 17 pouces", "Échappement sport", "Volant cuir"],
    coteActuelle: 12500,
    historiqueCote: [
      { annee: 2021, prix: 14500 },
      { annee: 2022, prix: 14000 },
      { annee: 2023, prix: 13500 },
      { annee: 2024, prix: 13000 },
      { annee: 2025, prix: 12500 }
    ]
  },
  {
    id: "renault-clio-iv-rs-200",
    marque: "Renault",
    modele: "Clio",
    version: "RS 200 EDC",
    generation: "IV",
    anneeMin: 2013,
    anneeMax: 2019,
    caracteristiques: {
      "0-100 km/h": "6,6 s",
      "1000 m DA": "26,4 s",
      "Poids": "1 130 kg",
      "Longueur": "4 062 mm",
      "Largeur": "1 744 mm",
      "Puissance": "200 ch"
    },
    equipements: ["Boîte EDC double embrayage", "Mode RS Drive", "Sièges sport", "Jantes 17 pouces", "Écran R-Link", "Aide au démarrage en côte"],
    coteActuelle: 11900,
    historiqueCote: [
      { annee: 2021, prix: 14800 },
      { annee: 2022, prix: 13900 },
      { annee: 2023, prix: 13000 },
      { annee: 2024, prix: 12400 },
      { annee: 2025, prix: 11900 }
    ]
  },
  {
    id: "renault-megane-iv-rs-280",
    marque: "Renault",
    modele: "Mégane",
    version: "RS 280",
    generation: "IV",
    anneeMin: 2018,
    anneeMax: 2023,
    caracteristiques: {
      "0-100 km/h": "5,7 s",
      "1000 m DA": "24,7 s",
      "Poids": "1 430 kg",
      "Longueur": "4 359 mm",
      "Largeur": "1 875 mm",
      "Puissance": "280 ch"
    },
    equipements: ["4 roues directrices 4Control", "Boîte EDC", "Suspension hydraulique", "Écran 8,7 pouces", "Sièges baquets", "Jantes 18 pouces"],
    coteActuelle: 24900,
    historiqueCote: [
      { annee: 2021, prix: 30500 },
      { annee: 2022, prix: 29000 },
      { annee: 2023, prix: 27500 },
      { annee: 2024, prix: 25900 },
      { annee: 2025, prix: 24900 }
    ]
  },
  {
    id: "volkswagen-golf-vii-gti",
    marque: "Volkswagen",
    modele: "Golf",
    version: "VII GTI",
    generation: "VII",
    anneeMin: 2013,
    anneeMax: 2020,
    caracteristiques: {
      "0-100 km/h": "6,5 s",
      "1000 m DA": "26,5 s",
      "Poids": "1 351 kg",
      "Longueur": "4 268 mm",
      "Largeur": "1 799 mm",
      "Puissance": "220 ch"
    },
    equipements: ["Boîte manuelle 6 rapports", "Différentiel à glissement limité", "Sièges sport", "Jantes 18 pouces", "GPS Discover Media", "Régulateur adaptatif"],
    coteActuelle: 16900,
    historiqueCote: [
      { annee: 2021, prix: 21500 },
      { annee: 2022, prix: 20200 },
      { annee: 2023, prix: 18700 },
      { annee: 2024, prix: 17600 },
      { annee: 2025, prix: 16900 }
    ]
  },
  {
    id: "volkswagen-golf-vii-r",
    marque: "Volkswagen",
    modele: "Golf",
    version: "VII R",
    generation: "VII",
    anneeMin: 2013,
    anneeMax: 2020,
    caracteristiques: {
      "0-100 km/h": "4,9 s",
      "1000 m DA": "23,8 s",
      "Poids": "1 488 kg",
      "Longueur": "4 268 mm",
      "Largeur": "1 799 mm",
      "Puissance": "300 ch"
    },
    equipements: ["Transmission 4Motion", "Boîte DSG 6 rapports", "Suspension DCC", "Jantes 19 pouces", "Sièges baquets", "Échappement sport"],
    coteActuelle: 27900,
    historiqueCote: [
      { annee: 2021, prix: 34500 },
      { annee: 2022, prix: 33000 },
      { annee: 2023, prix: 31000 },
      { annee: 2024, prix: 29200 },
      { annee: 2025, prix: 27900 }
    ]
  },
  {
    id: "audi-a3-8v-s3",
    marque: "Audi",
    modele: "A3",
    version: "S3 Sportback",
    generation: "8V",
    anneeMin: 2013,
    anneeMax: 2020,
    caracteristiques: {
      "0-100 km/h": "5,0 s",
      "1000 m DA": "24,5 s",
      "Poids": "1 470 kg",
      "Longueur": "4 310 mm",
      "Largeur": "1 802 mm",
      "Puissance": "310 ch"
    },
    equipements: ["Transmission quattro", "Boîte S tronic", "Suspension sport", "Virtual cockpit", "Phares Matrix LED", "Sièges sport"],
    coteActuelle: 26400,
    historiqueCote: [
      { annee: 2021, prix: 32500 },
      { annee: 2022, prix: 31000 },
      { annee: 2023, prix: 29000 },
      { annee: 2024, prix: 27500 },
      { annee: 2025, prix: 26400 }
    ]
  },
  {
    id: "mercedes-a45-amg-w176",
    marque: "Mercedes-Benz",
    modele: "Classe A",
    version: "A 45 AMG",
    generation: "W176",
    anneeMin: 2013,
    anneeMax: 2018,
    caracteristiques: {
      "0-100 km/h": "4,6 s",
      "1000 m DA": "23,6 s",
      "Poids": "1 490 kg",
      "Longueur": "4 299 mm",
      "Largeur": "1 780 mm",
      "Puissance": "360 ch"
    },
    equipements: ["Transmission 4MATIC", "Boîte double embrayage 7 rapports", "Mode Race", "Jantes 19 pouces", "Écran 8 pouces", "Sièges AMG Performance"],
    coteActuelle: 24800,
    historiqueCote: [
      { annee: 2021, prix: 30500 },
      { annee: 2022, prix: 28900 },
      { annee: 2023, prix: 26800 },
      { annee: 2024, prix: 25600 },
      { annee: 2025, prix: 24800 }
    ]
  },
  {
    id: "ford-focus-iii-st",
    marque: "Ford",
    modele: "Focus",
    version: "ST 2.0 EcoBoost",
    generation: "III",
    anneeMin: 2012,
    anneeMax: 2018,
    caracteristiques: {
      "0-100 km/h": "6,5 s",
      "1000 m DA": "26,3 s",
      "Poids": "1 360 kg",
      "Longueur": "4 358 mm",
      "Largeur": "1 823 mm",
      "Puissance": "250 ch"
    },
    equipements: ["Boîte manuelle 6 rapports", "Sièges Recaro", "Jantes 18 pouces", "Système SYNC 2", "Aide au stationnement", "Régulateur de vitesse"],
    coteActuelle: 10900,
    historiqueCote: [
      { annee: 2021, prix: 13500 },
      { annee: 2022, prix: 12800 },
      { annee: 2023, prix: 12000 },
      { annee: 2024, prix: 11400 },
      { annee: 2025, prix: 10900 }
    ]
  },
  {
    id: "alpine-a110-2017",
    marque: "Alpine",
    modele: "A110",
    version: "A110 Pure",
    generation: "2017",
    anneeMin: 2017,
    anneeMax: 2024,
    caracteristiques: {
      "0-100 km/h": "4,5 s",
      "1000 m DA": "23,2 s",
      "Poids": "1 082 kg",
      "Longueur": "4 181 mm",
      "Largeur": "1 798 mm",
      "Puissance": "252 ch"
    },
    equipements: ["Boîte double embrayage 7 rapports", "Châssis aluminium", "Sièges sport", "Jantes 18 pouces", "Écran tactile", "Mode Sport"],
    coteActuelle: 52900,
    historiqueCote: [
      { annee: 2021, prix: 48500 },
      { annee: 2022, prix: 50500 },
      { annee: 2023, prix: 52000 },
      { annee: 2024, prix: 52500 },
      { annee: 2025, prix: 52900 }
    ]
  }
];
