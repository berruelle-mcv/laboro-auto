// ================================================
//   LABORO Auto — Structure du diplôme (Bac Pro MCV, option PVOC)
//   Lot 1 du « modèle de diplôme » (10/12/2026) : PHOTOGRAPHIE EXACTE de ce que
//   le moteur fait aujourd'hui, sans rien inventer. Ce fichier n'est encore lu
//   par AUCUNE fonction de la plateforme : seul js/diplome-verif.js le compare
//   aux données (console du navigateur, préfixe [DIPLOME]).
//
//   Ici : la STRUCTURE (niveaux, options, profils, blocs, compétences, paliers,
//   épreuves). L'HABILLAGE (postes, messages du tuteur, postures, noms) reste
//   dans data/univers.js.
//
//   ⚠️ Les codes de compétences sont ceux déjà enregistrés dans les
//   progressions des élèves : ne jamais les changer.
//   Particularités de cet univers : un seul profil (1ère PVOC) ; bloc 2 codé
//   C2.1 à C2.4 (comme le référentiel) ; bloc 4 = B4.1 à B4.5 directement dans
//   la grille, groupe « G4 » (pas de regroupement).
// ================================================
const DIPLOME = {
  id: "bacpro-mcv",
  nom: "Bac Pro Métiers du Commerce et de la Vente",
  version: "2026-12-10",

  niveaux: [
    { id: "1ere", label: "Première", ordre: 2 },
    { id: "term", label: "Terminale", ordre: 3, derniere_annee: true }   // lot 4c (décision de Pascal, 18/12/2026) : dernière année du cursus → accueil des épreuves, messages de fin de parcours
  ],

  // Mêmes identifiants que LABORO_CONFIG.options (data/univers.js)
  options: [
    { id: "PVOC", bloc: "G4" }
  ],

  // Profils = valeur de la classe de l'élève (CU.classe), attribuée par le serveur
  // (codes_classes) — mêmes identifiants que LABORO_CONFIG.niveaux.
  //   missions   : listes de data/missions.js mises bout à bout (dashboard.js)
  //   filtres    : menu « compétence » de Mes missions (app.js, updateFiltreComp)
  profils: [
    { id: "1ere-PVOC", niveau: "1ere", option: "PVOC", missions: ["MISSIONS_PVOC_1", "MISSIONS_PVOC_2", "MISSIONS_PVOC_3"],
      filtres: ["C1", "C2", "C3", "B4"], portfolio: true, reflexivite: true, prepa_e2: null },
    // 12/12/2026 (lot B, décision de Pascal) : Terminale PVOC ouverte avant ses missions.
    //   missions_a_venir : liste vide acceptée par le vérificateur ; l'élève voit « Missions à venir ».
    //   prepa_e2 : menu « Préparation E2 PVOC » → « Bientôt disponible » tant que data/e2-pvoc.js n'existe pas.
    { id: "Term-PVOC", niveau: "term", option: "PVOC", missions: ["MISSIONS_PVOC_T"], missions_a_venir: true,
      filtres: ["C1", "C2", "C3", "B4"], portfolio: true, reflexivite: true, prepa_e2: "PVOC" }
  ],

  // libelle_menu (lot 4d, 18/12/2026) : intitulé dans le menu « compétence » de Mes missions
  blocs: [
    { id: "G1", label: "Conseiller et vendre", filtre: "C1", libelle_menu: "Bloc 1 — Conseiller et vendre" },
    { id: "G2", label: "Suivre les ventes", filtre: "C2", libelle_menu: "Bloc 2 — Suivre les ventes" },
    { id: "G3", label: "Fidéliser la clientèle et développer la relation client", filtre: "C3", libelle_menu: "Bloc 3 — Fidéliser la clientèle et développer la relation client" },
    { id: "G4", label: "Prospecter et valoriser l'offre commerciale", filtre: "B4", libelle_menu: "Bloc 4B — Prospecter et valoriser l'offre commerciale", option: "PVOC" }
  ],

  // Compétences de la grille (data/competences.js, COMP) et code du référentiel
  competences: [
    { code: "C1.1", bloc: "G1", code_officiel: "C1.1" },
    { code: "C1.2", bloc: "G1", code_officiel: "C1.2" },
    { code: "C1.3", bloc: "G1", code_officiel: "C1.3" },
    { code: "C2.1", bloc: "G2", code_officiel: "C2.1" },
    { code: "C2.2", bloc: "G2", code_officiel: "C2.2" },
    { code: "C2.3", bloc: "G2", code_officiel: "C2.3" },
    { code: "C2.4", bloc: "G2", code_officiel: "C2.4" },
    { code: "C3.1", bloc: "G3", code_officiel: "C3.1" },
    { code: "C3.2", bloc: "G3", code_officiel: "C3.2" },
    { code: "C3.3", bloc: "G3", code_officiel: "C3.3" },
    { code: "B4.1", bloc: "G4", code_officiel: "C4B.1" },
    { code: "B4.2", bloc: "G4", code_officiel: "C4B.2" },
    { code: "B4.3", bloc: "G4", code_officiel: "C4B.3" },
    { code: "B4.4", bloc: "G4", code_officiel: "C4B.4" },
    { code: "B4.5", bloc: "G4", code_officiel: "C4B.5" }
  ],

  // Aucun regroupement dans cet univers (le moteur regroupe pourtant B4.x en
  // « G4B » dans la grille, sans effet visible ici : G4B n'est pas affichée).
  sous_competences: {},

  transversales: [],

  paliers: [1, 2, 3],
  palier_reserve: {},

  options_missions: ["PVOC"],

  // Lot 4b (18/12/2026) : épreuves lues par le moteur (profil.js) pour le SCORE LABORO
  // (poids d'une mission = coef de l'épreuve de son bloc ; compétence transversale : son « coef »),
  // le PORTFOLIO (titre, coef, blocs ; bloc 4 selon l'option via blocs_par_option) et l'ACCUEIL
  // de Terminale (titre_court + contenu, pour les épreuves qui en ont). Un autre diplôme décrit
  // ici SES épreuves : le moteur ne connaît aucun nom d'épreuve ni aucun coefficient.
  //   texte_coef : texte du coefficient dans le portfolio ({coef} remplacé) ; défaut « Coef. {coef} »
  epreuves: [
    { id: "E31", label: "Vente-conseil (bloc 1 · Conseiller et vendre)", coef: 3, mode: "CCF", blocs: ["G1"], titre_court: "Conseiller et vendre", contenu: "Veille commerciale · Réalisation de la vente · Exécution de la vente · Communication" },
    { id: "E32", label: "Suivi des ventes (bloc 2 · Suivre les ventes)", coef: 2, mode: "CCF", blocs: ["G2"], titre_court: "Suivre les ventes", contenu: "Suivi commande · Services associés · Réclamations · Satisfaction client" },
    { id: "E33", label: "Fidélisation de la clientèle et développement de la relation client (bloc 3)", coef: 3, mode: "CCF", blocs: ["G3"], titre_court: "Développer la relation client", contenu: "Information client · Actions de fidélisation · Évaluation" },
    { id: "E2",  label: "Bloc 4 · épreuve écrite ponctuelle (hors CCF)", coef: 4, mode: "ponctuel", texte_coef: "Bloc 4 · coef. {coef} · épreuve écrite ponctuelle (hors CCF)",
      blocs_par_option: { PVOC: ["G4B"] }, blocs: ["G4B", "G4"] }
  ]
};
