const CHAMPS_OBLIGATOIRES = ["f-marque", "f-modele"];
const MAX_COMPARAISON = 3;

const etat = {
  resultats: [],
  selectionnee: null,
  comparaison: []
};

const $ = (id) => document.getElementById(id);

function normaliser(texte) {
  return (texte || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function formaterPrix(prix) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(prix);
}

function slug(texte) {
  return normaliser(texte).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function remplirDatalists() {
  const marques = [...new Set(VEHICULES.map((v) => v.marque))].sort();
  $("liste-marques").innerHTML = marques.map((m) => `<option value="${m}">`).join("");
  $("liste-modeles").innerHTML = VEHICULES.map(
    (v) => `<option value="${v.modele}">`
  ).join("");
}

function mettreAJourBoutonOk() {
  const marque = $("f-marque").value.trim();
  const modele = $("f-modele").value.trim();
  $("btn-ok").disabled = !(marque && modele);
}

function lireFiltres() {
  const anneeMin = parseInt($("f-annee-min").value, 10);
  const anneeMax = parseInt($("f-annee-max").value, 10);
  return {
    marque: normaliser($("f-marque").value),
    modele: normaliser($("f-modele").value),
    version: normaliser($("f-version").value),
    generation: normaliser($("f-generation").value),
    anneeMin: Number.isNaN(anneeMin) ? null : anneeMin,
    anneeMax: Number.isNaN(anneeMax) ? null : anneeMax
  };
}

function filtrerVehicules(f) {
  const crit = {
    marque: normaliser(f.marque),
    modele: normaliser(f.modele),
    version: normaliser(f.version),
    generation: normaliser(f.generation),
    anneeMin: f.anneeMin,
    anneeMax: f.anneeMax
  };
  return VEHICULES.filter((v) => {
    if (crit.marque && !normaliser(v.marque).includes(crit.marque)) return false;
    if (crit.modele && !normaliser(v.modele).includes(crit.modele)) return false;
    if (crit.version && !normaliser(v.version).includes(crit.version)) return false;
    if (crit.generation && !normaliser(v.generation).includes(crit.generation)) return false;
    if (crit.anneeMin !== null && v.anneeMax < crit.anneeMin) return false;
    if (crit.anneeMax !== null && v.anneeMin > crit.anneeMax) return false;
    return true;
  });
}

function lancerRecherche() {
  const filtres = lireFiltres();
  etat.resultats = filtrerVehicules(filtres);
  etat.selectionnee = null;
  afficherResultats();
}

function afficherResultats() {
  const panel = $("panel-versions");
  const liste = $("versions-liste");
  liste.innerHTML = "";
  if (etat.resultats.length === 0) {
    panel.classList.remove("hidden");
    $("versions-compteur").textContent = "Aucune version trouvée avec ces critères.";
    return;
  }
  panel.classList.remove("hidden");
  $("versions-compteur").textContent =
    etat.resultats.length === 1
      ? "1 version trouvée — cliquez dessus pour l'afficher."
      : `${etat.resultats.length} versions trouvées — cliquez sur une version pour l'afficher.`;
  etat.resultats.forEach((v) => {
    const carte = document.createElement("div");
    carte.className = "version-card" + (etat.selectionnee === v.id ? " selectionnee" : "");
    carte.innerHTML = `
      <div class="vc-titre">${v.marque} ${v.modele} — ${v.version}</div>
      <div class="vc-sous">${v.generation} · ${v.anneeMin}–${v.anneeMax} · ${v.caracteristiques["Puissance"]}</div>
      <div class="vc-actions">
        <button class="btn-secondaire btn-voir" type="button">Voir la fiche</button>
        <button class="btn-secondaire btn-comparer${etat.comparaison.includes(v.id) ? " actif" : ""}" type="button">
          ${etat.comparaison.includes(v.id) ? "Retirer de la comparaison" : "Comparer"}
        </button>
      </div>`;
    carte.querySelector(".btn-voir").addEventListener("click", (e) => {
      e.stopPropagation();
      selectionnerVersion(v.id);
    });
    carte.querySelector(".btn-comparer").addEventListener("click", (e) => {
      e.stopPropagation();
      basculerComparaison(v.id);
    });
    carte.addEventListener("click", () => selectionnerVersion(v.id));
    liste.appendChild(carte);
  });
}

function selectionnerVersion(id) {
  etat.selectionnee = id;
  document.querySelectorAll(".version-card").forEach((c, i) => {
    c.classList.toggle("selectionnee", etat.resultats[i].id === id);
  });
  afficherFiche(VEHICULES.find((v) => v.id === id));
}

function afficherFiche(v) {
  $("panel-fiche").classList.remove("hidden");
  $("fiche-titre").textContent = `${v.marque} ${v.modele} ${v.version} (${v.generation}, ${v.anneeMin}–${v.anneeMax})`;

  const specs = $("fiche-specs");
  specs.innerHTML = "";
  Object.entries(v.caracteristiques).forEach(([nom, valeur]) => {
    const carte = document.createElement("div");
    carte.className = "spec-card";
    carte.innerHTML = `<div class="spec-nom">${nom}</div><div class="spec-valeur">${valeur}</div>`;
    specs.appendChild(carte);
  });

  const eq = $("fiche-equipements");
  eq.innerHTML = "";
  v.equipements.forEach((e) => {
    const puce = document.createElement("span");
    puce.className = "equipement";
    puce.textContent = e;
    eq.appendChild(puce);
  });

  afficherCote(v);
  afficherAnnonces(v);
  $("panel-fiche").scrollIntoView({ behavior: "smooth", block: "start" });
}

function afficherCote(v) {
  const hist = v.historiqueCote;
  const premier = hist[0];
  const dernier = hist[hist.length - 1];
  const variation = ((dernier.prix - premier.prix) / premier.prix) * 100;

  $("cote-actuelle").textContent = `Cote actuelle : ${formaterPrix(v.coteActuelle)}`;
  const tendance = $("cote-tendance");
  const signe = variation >= 0 ? "+" : "";
  tendance.textContent = `${signe}${variation.toFixed(1)} % sur ${premier.annee}–${dernier.annee}`;
  tendance.className = "cote-tendance " + (variation >= 0 ? "hausse" : "baisse");

  dessinerCourbe(hist);
}

function dessinerCourbe(historique) {
  const svg = $("cote-chart");
  const W = 640;
  const H = 260;
  const padG = 70;
  const padD = 20;
  const padH = 24;
  const padB = 40;
  const largeur = W - padG - padD;
  const hauteur = H - padH - padB;

  const prixMin = Math.min(...historique.map((p) => p.prix));
  const prixMax = Math.max(...historique.map((p) => p.prix));
  const plage = prixMax - prixMin || 1;

  const x = (i) => padG + (i * largeur) / (historique.length - 1);
  const y = (p) => padH + hauteur - ((p - prixMin) / plage) * hauteur;

  let contenu = "";
  for (let i = 0; i <= 4; i++) {
    const gy = padH + (i * hauteur) / 4;
    const gp = prixMax - (i * plage) / 4;
    contenu += `<line x1="${padG}" y1="${gy}" x2="${W - padD}" y2="${gy}" stroke="#e3e8ee" stroke-width="1"/>`;
    contenu += `<text x="${padG - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5b6b7b">${Math.round(gp / 1000)}k€</text>`;
  }

  const points = historique.map((p, i) => `${x(i)},${y(p.prix)}`).join(" ");
  contenu += `<polyline points="${points}" fill="none" stroke="#1f6feb" stroke-width="2.5" stroke-linejoin="round"/>`;

  historique.forEach((p, i) => {
    contenu += `<circle cx="${x(i)}" cy="${y(p.prix)}" r="4.5" fill="#1f6feb"/>`;
    contenu += `<text x="${x(i)}" y="${H - padB + 18}" text-anchor="middle" font-size="12" fill="#1c2733">${p.annee}</text>`;
    contenu += `<text x="${x(i)}" y="${y(p.prix) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#1857b8">${formaterPrix(p.prix)}</text>`;
  });

  svg.innerHTML = contenu;
}

function afficherAnnonces(v) {
  const recherche = `${v.marque} ${v.modele} ${v.version}`;
  const q = encodeURIComponent(recherche);
  const liens = [
    {
      nom: "Le Bon Coin",
      url: `https://www.leboncoin.fr/recherche/?category=10&text=${q}`
    },
    {
      nom: "AutoScout24",
      url: `https://www.autoscout24.fr/lst/${slug(v.marque)}/${slug(v.modele)}?atype=C&cy=F`
    },
    {
      nom: "Cars in Cars Out",
      url: `https://www.carsincarsout.io/fr/listings?search=${q}`
    }
  ];
  const conteneur = $("fiche-annonces");
  conteneur.innerHTML = "";
  liens.forEach((l) => {
    const a = document.createElement("a");
    a.className = "annonce-lien";
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = l.nom;
    conteneur.appendChild(a);
  });
}

function basculerComparaison(id) {
  const index = etat.comparaison.indexOf(id);
  if (index >= 0) {
    etat.comparaison.splice(index, 1);
  } else {
    if (etat.comparaison.length >= MAX_COMPARAISON) {
      etat.comparaison.shift();
    }
    etat.comparaison.push(id);
  }
  afficherResultats();
  afficherComparaison();
}

function afficherComparaison() {
  const panel = $("panel-comparaison");
  const conteneur = $("comparaison-table");
  if (etat.comparaison.length < 2) {
    panel.classList.add("hidden");
    return;
  }
  panel.classList.remove("hidden");
  const selectionnes = etat.comparaison
    .map((id) => VEHICULES.find((v) => v.id === id))
    .filter(Boolean);

  const lignes = [
    ["Version", (v) => `${v.marque} ${v.modele} ${v.version}`],
    ["Génération / années", (v) => `${v.generation} · ${v.anneeMin}–${v.anneeMax}`],
    ["0-100 km/h", (v) => v.caracteristiques["0-100 km/h"]],
    ["1000 m DA", (v) => v.caracteristiques["1000 m DA"]],
    ["Poids", (v) => v.caracteristiques["Poids"]],
    ["Longueur", (v) => v.caracteristiques["Longueur"]],
    ["Largeur", (v) => v.caracteristiques["Largeur"]],
    ["Puissance", (v) => v.caracteristiques["Puissance"]],
    ["Cote actuelle", (v) => formaterPrix(v.coteActuelle)]
  ];

  let html = "<table><thead><tr><th>Caractéristique</th>";
  selectionnes.forEach((v) => {
    html += `<th>${v.marque} ${v.modele} ${v.version}</th>`;
  });
  html += "</tr></thead><tbody>";
  lignes.forEach(([nom, fn]) => {
    html += `<tr><td><strong>${nom}</strong></td>`;
    selectionnes.forEach((v) => {
      html += `<td>${fn(v)}</td>`;
    });
    html += "</tr>";
  });
  html += "</tbody></table>";
  conteneur.innerHTML = html;
}

function initialiser() {
  remplirDatalists();
  CHAMPS_OBLIGATOIRES.concat(["f-version", "f-generation", "f-annee-min", "f-annee-max"]).forEach((id) => {
    $(id).addEventListener("input", mettreAJourBoutonOk);
  });
  $("btn-ok").addEventListener("click", lancerRecherche);
  mettreAJourBoutonOk();
}

document.addEventListener("DOMContentLoaded", initialiser);
