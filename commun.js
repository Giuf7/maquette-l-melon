/* Contenu partagé par les deux maquettes (repris et résumé depuis l-melon.com). */
const BASE = "https://l-melon.com/wp-content/uploads/";
const u = (chemin) => BASE + chemin;

/* "min" = version 768 px, "max" = pleine taille */
const taille = (dossier, ext, suffixe) => (nom) => ({
  min: u(`${dossier}${nom}${suffixe}.${ext}`),
  max: u(`${dossier}${nom}.${ext}`),
});
const plein = (chemin) => ({ min: u(chemin), max: u(chemin) });
const png = taille("2025/10/", "png", "-768x432");
const plan = taille("2025/10/", "jpg", "-768x543");
const planC = taille("2026/04/", "jpg", "-768x680");
const avecLegende = (img, legende) => ({ ...img, legende });
const plans = (fabrique, liste) => liste.map(([nom, legende]) => avecLegende(fabrique(nom), legende));

const PROJETS = [
  {
    id: "escouffiaux", nom: "L’Escouffiaux", type: "Construction neuve", usage: "Logement", lieu: "Wasmes",
    accroche: "Huit logements et deux maisons sur une ancienne friche minière.",
    texte: [
      "Un immeuble de huit appartements, d’une à trois chambres avec deux penthouses, accompagné de deux maisons mitoyennes. Un espace commercial est prévu au rez-de-chaussée.",
      "Le terrain impose ses règles : trois anciens puits de mine interdisent de construire dans un rayon de 20 m et le sol est pollué. Les mouvements de terre sont limités et le stationnement est aménagé en surface.",
    ],
    photos: [1, 2, 3, 4, 6, 7, 8, 9].map((n) => png(`IMMEUBLE-${n}`)),
    plans: plans(plan, [
      ["Plan-detage-Implantation_page-0001", "Implantation"], ["Plan-detage-NIV-0_page-0001", "Rez-de-chaussée"],
      ["Plan-detage-NIV-1_page-0001", "Niveau 1"], ["Plan-detage-NIV-2_page-0001", "Niveau 2"], ["Plan-detage-NIV-3_page-0001", "Niveau 3"],
      ["Elevation-SUD_page-0001", "Élévation sud"], ["Elevation-NORD_page-0001", "Élévation nord"],
    ]),
  },
  {
    id: "nassogne", nom: "Nassogne", type: "Construction neuve", usage: "Logement en bois CLT", lieu: "Nassogne",
    accroche: "Une longère en bois posée sur un socle en pierre, face à la vallée.",
    texte: [
      "La maison reprend la forme de la longère traditionnelle, posée sur un socle en pierre du pays qui abrite les pièces de vie et peut accueillir une terrasse couverte.",
      "La structure en bois lamellé-croisé (CLT) reste apparente à l’intérieur. Dehors, le bardage bois répond au schiste local. La parcelle, en limite de zone agricole, réduit fortement la surface constructible.",
    ],
    photos: ["FAC-avant-1", "FAC-arriere", "FAC-avant-2", "FAC-Laterale_000", "FAC-route_000", "INT-1", "INT-2", "INT-Terrasse"].map(png),
    plans: plans(plan, [
      ["Plan-detage-Niveau-0_page-0001", "Rez-de-chaussée"], ["Plan-detage-Niveau-1_page-0001", "Étage"],
      ["Elevation-Facade-Sud_page-0001", "Façade sud"], ["Elevation-Facade-Nord_page-0001", "Façade nord"],
      ["Coupe-du-batiment-Coupe-A_page-0001", "Coupe A"], ["Coupe-du-batiment-Coupe-B_page-0001", "Coupe B"],
    ]),
  },
  {
    id: "bogaerts", nom: "Bogaerts", type: "Transformation", usage: "Logement et cabinet médical",
    accroche: "Une ancienne grange devient une maison, avec un cabinet médical attenant.",
    texte: [
      "Le rez-de-chaussée s’ouvre en double hauteur derrière de grandes baies cintrées. À l’étage, deux volumes sont reliés par une passerelle, et les combles accueillent des mezzanines.",
      "La maçonnerie existante est conservée au maximum, complétée de briques de récupération et de pierre de Gobertange. La toiture est isolée à la ouate de cellulose.",
    ],
    photos: [
      plein("2025/10/01b70d11-fb1a-4bc6-bc27-3887e093a094.jpg"),
      ...["ELE-avant", "ELE-arriere-1", "ELE-arriere-2", "ELE-lat", "INT-5-1", "INT-1-2", "INT-2-2", "INT-3-1", "INT-4-1"].map(png),
    ],
    plans: plans(plan, [
      ["Plan-detage-Rez-de-chaussee._page-0001", "Rez-de-chaussée"], ["Plan-detage-1er-etage._page-0001", "1er étage"],
      ["Plan-detage-2eme-etage._page-0001", "2e étage"], ["Elevation-de-construction-ELE-SUD_page-0001", "Élévation sud"],
      ["Coupe-du-batiment-Coupe-B-Copie-1_page-0001", "Coupe A"],
    ]),
  },
  {
    id: "pap", nom: "PAP", type: "Rénovation", usage: "Logement",
    accroche: "Une maison remise de plain-pied et ouverte sur le jardin.",
    texte: [
      "Le séjour était sombre et la cuisine isolée. Les planchers arrière sont ramenés au niveau des pièces principales et une petite extension apporte une grande baie coulissante.",
      "La brique de parement laisse place à une isolation, habillée par endroits d’un bardage vertical en bois ajouré.",
    ],
    photos: ["FAC-arriere-1", "FAC-arriere-2", "Fac-avant-2-1", "FAC-avant-1-1", "INT-1-1", "INT-2-1", "INT-3", "INT-4", "INT-5"].map(png),
    plans: plans(plan, [
      ["Plan-detage-01-Niveau-inferieur_page-0001", "Niveau inférieur"], ["Plan-detage-02-Niveau-superieur_page-0001", "Niveau supérieur"],
      ["Plan-detage-03-Combles_page-0001", "Combles"], ["Elevation-Elevation-Sud_page-0001", "Élévation sud"],
    ]),
  },
  {
    id: "cailloux", nom: "Cailloux", type: "Transformation", usage: "Surélévation et duplex",
    accroche: "Une surélévation en bois, montée en trois jours.",
    texte: [
      "Le bâtiment existant reçoit un étage en bois lamellé-croisé (CLT) et un petit logement en duplex sur le côté. L’ancien rez-de-chaussée est isolé et bardé de bois ajouré, l’extension est isolée au liège.",
      "La préfabrication raccourcit le chantier : trois jours pour poser le CLT, un jour pour les châssis, trois semaines pour la toiture et les façades.",
    ],
    photos: ["ELE-av-scaled", "ELE-lat-scaled", "CLT-1-scaled", "CLT-2-scaled", "CLT-3-scaled", "CLT-4-scaled", "CLT-5-scaled"]
      .map((n) => plein(`2026/04/${n}.jpg`))
      .concat([1, 2].map((n) => avecLegende(plein(`2026/04/INIT-${n}-scaled.jpg`), "Situation initiale"))),
    plans: [["NIV-0_page-0001", "Rez-de-chaussée"], ["NIV-1_page-0001", "Étage"], ["FAC-AV_page-0001", "Façade avant"],
      ["FAC-ARR_page-0001", "Façade arrière"], ["COUPE-B_page-0001", "Coupe"]].map(([n, l]) => avecLegende(plein(`2026/04/${n}.jpg`), l)),
  },
  {
    id: "chalet", nom: "Chalet", type: "Commerce", usage: "Structure démontable",
    accroche: "Un chalet à raclette de 150 places pour les marchés de Noël.",
    texte: [
      "Une grande salle sur deux niveaux, une terrasse pour les animations et les concerts, et un comptoir à emporter en façade.",
      "L’allure d’un chalet traditionnel cache une structure en CLT pensée pour être démontée, stockée puis remontée.",
    ],
    photos: [["Image5", 465], ["Image4", 465], ["Image6", 465], ["Image8", 432], ["Image9", 472]]
      .map(([n, h]) => ({ min: u(`2026/04/${n}-768x${h}.png`), max: u(`2026/04/${n}.png`) })),
    plans: plans(planC, [["NIV-0-1_page-0001", "Rez-de-chaussée"], ["ELEVAION-Avant_page-0001", "Façade avant"],
      ["ELEVATION-Droite_page-0001", "Façade droite"], ["ELEVATION-Gauche_page-0001", "Façade gauche"]]),
  },
  {
    id: "garibaldi", nom: "Garibaldi", type: "Rénovation", usage: "Deux duplex",
    accroche: "Deux logements créés, et une façade retrouvée grâce aux archives.",
    texte: [
      "L’immeuble est divisé en deux appartements en duplex. Les archives communales ont permis de retrouver les couleurs et le dessin des châssis d’origine.",
      "Châssis à double cadre, bandeaux de briques, pierre bleue sablée, ferronneries repeintes et enduit imitant la pierre : la façade est restaurée selon son ancien calepinage.",
    ],
    photos: [
      { min: u("2026/04/ELE-av-1-768x1027.jpg"), max: u("2026/04/ELE-av-1.jpg"), legende: "Après travaux" },
      { min: u("2026/04/INIT-768x1024.jpg"), max: u("2026/04/INIT.jpg"), legende: "Situation initiale" },
    ],
    plans: [],
  },
];

const ETAPES = [
  ["Conception", "On part de vos besoins et de votre budget : esquisse, puis développement du projet."],
  ["Permis d’urbanisme", "Préparation et introduction du permis, ou de la régularisation."],
  ["Choix des entreprises", "Métrés, cahier des charges et aide pour comparer les devis."],
  ["Chantier", "Plans d’exécution et suivi des travaux jusqu’à la réception."],
];

const PARCOURS = [
  ["Avant l’architecture", "Sciences industrielles à Nivelles, puis École des Arts de Braine-l’Alleud."],
  ["2022", "Master en architecture avec distinction, ULB La Cambre Horta."],
  ["2022", "Renfort chez AVA Architecture pour le concours du restaurant de Brucity."],
  ["2022 à 2024", "Stage chez TP-Architecture."],
  ["Depuis décembre 2024", "Collaboration avec TP-Architecture et projets personnels."],
];

const ATELIER = [
  { titre: "Peintures", note: "Tirages et originaux sur demande.", images: [
    "2023/12/IMG_20201021_203955_905", "2023/12/IMG_20201021_204434_261", "2023/12/IMG_20210415_192701_400", "2023/12/IMG_20201021_204623_284",
  ].map((n) => ({ min: u(n + "-1024x1024.jpg"), max: u(n + "-scaled.jpg") })) },
  { titre: "Photographies", note: "Tirages sur demande.", images: [
    "2023/12/IMG_20220526_183215", "2023/12/IMG_20220527_181036_874", "2023/12/IMG_20220528_182527", "2023/12/IMG_20220529_183239_760",
  ].map((n) => plein(n + "-scaled.jpg")) },
  { titre: "Mobilier et objets", note: "Table Rochet, Table 421, fraiseuse CNC, abat-jour.", images: [
    avecLegende(plein("2023/12/tablerochet1.jpg"), "Table Rochet"),
    avecLegende(plein("2025/02/Capture-decran-2025-02-22-145258.png"), "Table 421"),
    avecLegende(plein("2025/02/Capture-decran-2025-02-22-150919.png"), "Fraiseuse CNC"),
    avecLegende(plein("2023/11/lampe1.jpg"), "Abat-jour"),
  ] },
];

const MEMOIRE = {
  titre: "Architecture impossible, le changement de paradigme des espaces numériques",
  texte: "Mémoire de master consacré aux architectures impossibles, explorées à travers huit terrains d’expérimentation en réalité virtuelle.",
  image: { min: u("2023/12/Serie-Cadre-2-1024x886.jpg"), max: u("2023/12/Serie-Cadre-2-2048x1772.jpg") },
};

const LOGO = u("2023/11/2-transp.png");
const MAIL = "info@L-Melon.com";
const TEL = "+32 489 57 93 05";
const ZONE = "Wallonie, Bruxelles et Flandre";

/* Image avec repli sur la pleine taille si la version réduite n'existe pas */
function img(photo, alt, classe = "", grand = false) {
  const src = grand ? photo.max : photo.min;
  return `<img class="${classe}" src="${src}" alt="${alt}" loading="${grand ? "eager" : "lazy"}"
    onerror="if(this.src!=='${photo.max}'){this.src='${photo.max}'}else{this.classList.add('absente')}">`;
}

/* Groupe d'images agrandissables */
const GROUPES = [];
function galerie(images, titre, classe) {
  const g = GROUPES.push({ images, titre }) - 1;
  return `<div class="${classe}">${images.map((p, i) => `
    <figure><button type="button" data-zoom="${g}:${i}" aria-label="Agrandir : ${p.legende || titre}, image ${i + 1}">${img(p, p.legende || titre)}</button>
    ${p.legende ? `<figcaption>${p.legende}</figcaption>` : ""}</figure>`).join("")}</div>`;
}

function formulaire() {
  return `<form class="formulaire" novalidate>
    <fieldset><legend>Votre projet</legend>
      ${["Construire", "Rénover", "Transformer", "Commerce", "Autre"].map((c, i) => `<label class="choix"><input type="radio" name="type" value="${c}" ${i ? "" : "checked"}><span>${c}</span></label>`).join("")}
    </fieldset>
    <div class="duo">
      <label>Nom<input name="nom" autocomplete="name" required></label>
      <label>Commune du bien<input name="commune"></label>
    </div>
    <div class="duo">
      <label>E-mail<input type="email" name="email" autocomplete="email" required></label>
      <label>Téléphone (facultatif)<input type="tel" name="tel" autocomplete="tel"></label>
    </div>
    <label>Décrivez votre projet en quelques lignes<textarea name="message" rows="5" required></textarea></label>
    <button type="submit" class="bouton">Envoyer ma demande</button>
    <p class="retour" role="status"></p>
  </form>`;
}

/* Visionneuse, formulaire, menu et routage */
function demarrer(pages, { transitions = false } = {}) {
  const app = document.getElementById("app");
  const boite = document.createElement("dialog");
  boite.className = "visionneuse";
  boite.innerHTML = `<button class="v-fermer" type="button">Fermer</button>
    <button class="v-prec" type="button" aria-label="Image précédente">‹</button><img alt=""><button class="v-suiv" type="button" aria-label="Image suivante">›</button><p></p>`;
  document.body.appendChild(boite);
  let groupe = 0, rang = 0;
  const montrer = () => {
    const { images, titre } = GROUPES[groupe];
    rang = (rang + images.length) % images.length;
    boite.querySelector("img").src = images[rang].max;
    boite.querySelector("img").alt = images[rang].legende || titre;
    boite.querySelector("p").textContent = `${images[rang].legende || titre}, ${rang + 1} sur ${images.length}`;
  };
  boite.addEventListener("click", (e) => {
    if (e.target === boite || e.target.matches(".v-fermer")) boite.close();
    if (e.target.matches(".v-prec")) { rang--; montrer(); }
    if (e.target.matches(".v-suiv")) { rang++; montrer(); }
  });
  boite.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { rang--; montrer(); }
    if (e.key === "ArrowRight") { rang++; montrer(); }
  });

  document.addEventListener("click", (e) => {
    const zoom = e.target.closest("[data-zoom]");
    if (zoom) { [groupe, rang] = zoom.dataset.zoom.split(":").map(Number); montrer(); boite.showModal(); }
    if (e.target.closest("[data-menu]")) document.body.classList.toggle("menu-ouvert");
    else if (e.target.closest("nav a")) document.body.classList.remove("menu-ouvert");
    const filtre = e.target.closest("[data-filtre]");
    if (filtre) {
      document.querySelectorAll("[data-filtre]").forEach((b) => b.setAttribute("aria-pressed", b === filtre));
      document.querySelectorAll("[data-type]").forEach((c) => (c.hidden = filtre.dataset.filtre !== "Tous" && c.dataset.type !== filtre.dataset.filtre));
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, retour = f.querySelector(".retour");
    const manque = [...f.querySelectorAll("[required]")].find((c) => !c.value.trim() || !c.checkValidity());
    if (manque) {
      retour.textContent = `Complétez le champ « ${manque.parentElement.firstChild.textContent.trim()} » pour envoyer la demande.`;
      manque.focus();
    } else {
      retour.textContent = "Maquette : rien n’est envoyé. Sur le site final, votre demande arrivera directement dans la boîte mail.";
    }
  });

  const router = () => {
    const [page = "", param] = location.hash.replace(/^#\/?/, "").split("/");
    GROUPES.length = 0;
    if (boite.open) boite.close();
    const rendu = pages[page] || pages[""];
    document.body.dataset.page = pages[page] ? page || "accueil" : "accueil";
    document.body.classList.remove("menu-ouvert");
    app.innerHTML = rendu(param);
    document.querySelectorAll("nav a").forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === `#/${page}`));
    window.scrollTo(0, 0);
    document.dispatchEvent(new Event("page"));
  };
  window.addEventListener("hashchange", () => {
    /* Transition entre les pages, si la maquette la demande et si le navigateur la permet */
    const anime = transitions && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (anime) document.startViewTransition(router);
    else router();
  });
  router();
}
