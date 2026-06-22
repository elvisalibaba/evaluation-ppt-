export type SlideTone = "blue" | "dark" | "gold" | "red" | "green";
export type SlideLayout =
  | "cover"
  | "divider"
  | "statement"
  | "cards"
  | "timeline"
  | "decision"
  | "agenda"
  | "finance"
  | "platform";

export type SlideContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "line"; text: string }
  | { type: "bulletList"; items: string[] };

export type SlideData = {
  number: string;
  path: string;
  sourceHeading: string;
  title: string;
  tone: SlideTone;
  layout: SlideLayout;
  blocks: SlideContentBlock[];
};

export const presentationMeta = {
  institution: "République Démocratique du Congo",
  ministry: "Ministère de l’Intérieur",
  project: "Contrôle des effectifs de la PNC",
  year: "2026",
  presenter: "Africa Business Agency",
};

export const slides: SlideData[] = [
  {
    number: "01",
    path: "/slides/01",
    sourceHeading: "Diapositive 1 : Page de garde",
    title: "Réunion d'évaluation du projet",
    tone: "dark",
    layout: "cover",
    blocks: [
      { type: "line", text: "Nom du projet : Contrôle des effectifs de la PNC" },
      { type: "line", text: "Date : Mardi 23/06/2026 à 14h00" },
      { type: "line", text: "Présenté par : Africa Business Agency" },
    ],
  },
  {
    number: "02",
    path: "/slides/02",
    sourceHeading: "Diapositive 2 : Contexte et objectif global de la réunion",
    title: "Contexte et objectif global de la réunion",
    tone: "blue",
    layout: "statement",
    blocks: [
      { type: "heading", text: "Contexte" },
      {
        type: "paragraph",
        text: "La présente réunion vise à réaliser un état des lieux complet et une évaluation approfondie de l’avancement du projet de contrôle et enrôlement biométrique, préalablement à la grande réunion prévue le 8 Juillet avec son Excellence le VPM, Ministre de l’Intérieur.",
      },
    ],
  },
  {
    number: "03",
    path: "/slides/03",
    sourceHeading: "Diapositive 3 Objectif de la réunion",
    title: "Objectif de la réunion",
    tone: "green",
    layout: "statement",
    blocks: [
      {
        type: "paragraph",
        text: "L’objectif de ladite rencontre est de fournir une vision claire des réalisations en mettant en avant les avancés réalisés, les difficultés rencontrées et les prochaines étapes prévues. Cette présentation permettra à l’Autorité de disposer des informations nécessaires pour orienter de décisions et valider les arbitrages attendus lors de la réunion du 08 Juillet.",
      },
    ],
  },
  {
    number: "04",
    path: "/slides/04",
    sourceHeading: "Diapositive 4 : État d'avancement du projet",
    title: "État d'avancement du projet",
    tone: "gold",
    layout: "divider",
    blocks: [],
  },
  {
    number: "05",
    path: "/slides/05",
    sourceHeading: "Diapositive 5 Logistique et matériel stratégique",
    title: "Logistique et matériel stratégique",
    tone: "gold",
    layout: "cards",
    blocks: [
      {
        type: "bulletList",
        items: [
          "Etat : matériel stratégique est bel et bien arrivé à Kinshasa",
          "Action à mener : afin de garantir la disponibilité du matériel dans le délai requis, il convient d’initier les formalités de dédouanement et les démarches d’exonération auprès du Ministère des Finances.",
          "Prochaine étape : dès sa mise à disposition, le matériel sera réceptionné, inventorié et conservé dans des locaux sécurisés du Ministère de l’Intérieur ou de la Police nationale Congolaise (PNC).",
        ],
      },
    ],
  },
  {
    number: "06",
    path: "/slides/06",
    sourceHeading: "Diapositive 6 Réalisations effectuées",
    title: "Réalisations effectuées",
    tone: "green",
    layout: "cards",
    blocks: [
      {
        type: "paragraph",
        text: "L’analyse de l’existant terminée, nous avons réalisé l’audit de l’existant dont le rapport sera fourni à l’Autorité et développé deux logiciels sur mesure notamment :",
      },
      {
        type: "bulletList",
        items: [
          "✓ Logiciel de contrôle biométrique",
          "✓ Logiciel d’enrôlement biométrique",
        ],
      },
    ],
  },
  {
    number: "07",
    path: "/slides/07",
    sourceHeading: "Diapositive 7 Présentation des étapes du projet",
    title: "Présentation des étapes du projet",
    tone: "blue",
    layout: "timeline",
    blocks: [
      { type: "paragraph", text: "Nous avons scindé le projet en plusieurs phases à savoir :" },
      {
        type: "bulletList",
        items: [
          "Analyse de l’existant (terminée)",
          "Préparatif avant déploiement (à venir) : tests, simulation grandeur nature, formation du personnel de la PNC.",
          "Déploiement sur terrain : opérations dans les 26 provinces",
          "Consolidation : traitement des données collectées après le déploiement et soumission du rapport global de la mission.",
        ],
      },
      {
        type: "paragraph",
        text: "La mission de contrôle des effectifs a pour objectif final, la constitution du fichier biométrique (fiable et sécurisé) des effectifs, destiné à fournir en informations la nouvelle base de données de Police Nationale Congolaise.",
      },
    ],
  },
  {
    number: "08",
    path: "/slides/08",
    sourceHeading: "Diapositive 8 : Urgence de la nouvelle base de données",
    title: "Urgence de la nouvelle base de données",
    tone: "red",
    layout: "cards",
    blocks: [
      { type: "heading", text: "Constat général" },
      {
        type: "paragraph",
        text: "La base de données actuelle n’est pas conforme aux standards internationaux et entraîne plusieurs conséquences majeures, notamment :",
      },
      {
        type: "bulletList",
        items: [
          "Un dysfonctionnement administratif lié au manque de maîtrise réelle des effectifs ;",
          "Un dysfonctionnement financier lié au manque de maîtrise de la masse salariale ;",
          "Des limites dans la gestion opérationnelle, logistique et institutionnelle.",
        ],
      },
    ],
  },
  {
    number: "09",
    path: "/slides/09",
    sourceHeading: "Diapositive 9 : Décision stratégique attendue",
    title: "Décision stratégique attendue",
    tone: "gold",
    layout: "decision",
    blocks: [
      { type: "heading", text: "Lancement parallèle des travaux" },
      {
        type: "paragraph",
        text: "Il est proposé de lancer immédiatement, et en parallèle du contrôle des effectifs sur terrain, les travaux de mise en place de la nouvelle base de données.",
      },
      {
        type: "paragraph",
        text: "Cette décision vise à valider le principe d’un lancement parallèle afin d’anticiper la modernisation du fichier unique de la Police nationale congolaise.",
      },
    ],
  },
  {
    number: "10",
    path: "/slides/10",
    sourceHeading: "Diapositive 10 : Vision de modernisation",
    title: "Vision de modernisation",
    tone: "blue",
    layout: "platform",
    blocks: [
      { type: "heading", text: "Vers un fichier unique fiable et structuré" },
      {
        type: "paragraph",
        text: "Cette approche permettra de ne pas limiter la mission au contrôle et à l’enrôlement biométrique.",
      },
      {
        type: "paragraph",
        text: "Elle permettra également de préparer une base administrative, financière, logistique et opérationnelle plus fiable, mieux structurée et conforme aux besoins institutionnels.",
      },
    ],
  },
  {
    number: "11",
    path: "/slides/11",
    sourceHeading: "Diapositive 11 : Mise en place du cadre institutionnel",
    title: "Mise en place du cadre institutionnel",
    tone: "green",
    layout: "decision",
    blocks: [
      { type: "heading", text: "Comité de pilotage" },
      {
        type: "paragraph",
        text: "Il est proposé de mettre en place un Comité de pilotage chapoté par l’Autorité, via un arrêté ministériel, conformément au document décrivant l’organigramme du comité.",
      },
      {
        type: "paragraph",
        text: "Ce comité aura pour mission d’assurer l’orientation, le suivi et la coordination stratégique de la mission.",
      },
      {
        type: "paragraph",
        text: "Il est également proposé d’accélérer la préparation, la signature et la publication des arrêtés y relatifs, afin de doter la mission d’un cadre institutionnel clair, légitime et opérationnel.",
      },
    ],
  },
  {
    number: "12",
    path: "/slides/12",
    sourceHeading: "Diapositive 12 : Groupe de travail technique",
    title: "Groupe de travail technique",
    tone: "blue",
    layout: "cards",
    blocks: [
      { type: "heading", text: "Composition et rôle" },
      {
        type: "paragraph",
        text: "Il est proposé de constituer un groupe de travail par arrêté ministériel, composé notamment de :",
      },
      {
        type: "bulletList",
        items: [
          "La Direction informatique ;",
          "La Direction des ressources humaines ;",
          "Africa Business Agency.",
        ],
      },
      {
        type: "paragraph",
        text: "Ce groupe aura pour mission d’évaluer, sur le plan technique, les travaux de mise en place de la nouvelle base de données et de rendre compte au Comité de pilotage.",
      },
    ],
  },
  {
    number: "13",
    path: "/slides/13",
    sourceHeading: "Diapositive 13 : Présentation-démonstration FUGI-PNC",
    title: "Présentation-démonstration FUGI-PNC",
    tone: "dark",
    layout: "platform",
    blocks: [
      { type: "heading", text: "Fichier Unique de Gestion Intégrée de la Police Nationale Congolaise" },
      {
        type: "paragraph",
        text: "Le FUGI-PNC est une plateforme destinée à assurer la gestion intégrée de la Police Nationale Congolaise.",
      },
      {
        type: "paragraph",
        text: "Elle permettra notamment la gestion administrative et financière, incluant :",
      },
      {
        type: "bulletList",
        items: [
          "Le recrutement ;",
          "L’affectation ;",
          "La retraite ;",
          "Les sanctions ;",
          "Les prestations ;",
          "Les équipements ;",
          "Et les autres volets nécessaires à une gestion moderne et centralisée.",
        ],
      },
    ],
  },
  {
    number: "14",
    path: "/slides/14",
    sourceHeading: "Diapositive 14 : Mobilisation des ressources financières",
    title: "Mobilisation des ressources financières",
    tone: "gold",
    layout: "finance",
    blocks: [
      {
        type: "paragraph",
        text: "La disponibilité des ressources financières demeure un facteur déterminant pour la continuité et la réussite de la mission.",
      },
      { type: "paragraph", text: "Les besoins identifiés portent notamment sur :" },
      {
        type: "bulletList",
        items: [
          "Le contrat complémentaire relatif aux cartes biométriques de contrôle ;",
          "Le règlement du solde de 50 % du premier contrat ABA ;",
          "Le financement du déploiement opérationnel dans les 26 provinces.",
        ],
      },
    ],
  },
  {
    number: "15",
    path: "/slides/15",
    sourceHeading: "Diapositive 15 : Implication des ministères financiers",
    title: "Implication des ministères financiers",
    tone: "red",
    layout: "finance",
    blocks: [
      {
        type: "paragraph",
        text: "Il est recommandé d’associer le Vice-Premier ministre, ministre du Budget, ainsi que le ministre des Finances à la réunion d’évaluation prévue le 8 juillet.",
      },
      { type: "paragraph", text: "Cette démarche permettra :" },
      {
        type: "bulletList",
        items: [
          "De porter à leur attention l’importance stratégique de la mission ;",
          "De faciliter les arbitrages nécessaires ;",
          "De favoriser la mise à disposition des ressources dans les meilleurs délais.",
        ],
      },
    ],
  },
  {
    number: "16",
    path: "/slides/16",
    sourceHeading: "Diapositive 16 : Décaissement des ressources",
    title: "Décaissement des ressources",
    tone: "gold",
    layout: "finance",
    blocks: [
      {
        type: "paragraph",
        text: "Il est proposé d’inscrire à l’ordre du jour de la réunion du 8 juillet les points relatifs aux arbitrages financiers avec le ministère du Budget et le ministère des Finances.",
      },
      { type: "paragraph", text: "Ces arbitrages devront porter notamment sur :" },
      {
        type: "bulletList",
        items: [
          "Le financement du contrat complémentaire relatif aux cartes biométriques de contrôle ;",
          "Le paiement des 50 % restants du premier contrat ABA ;",
          "Le budget nécessaire au déploiement opérationnel dans les 26 provinces ;",
          "Les moyens logistiques, techniques et institutionnels indispensables à la réussite de la mission.",
        ],
      },
    ],
  },
  {
    number: "17",
    path: "/slides/17",
    sourceHeading: "Diapositive 17 : Agenda proposé pour la réunion préparatoire",
    title: "Agenda proposé pour la réunion préparatoire",
    tone: "blue",
    layout: "agenda",
    blocks: [
      { type: "line", text: "Date : Mardi" },
      { type: "line", text: "Heure : 14h00" },
      {
        type: "paragraph",
        text: "L’agenda proposé vise à structurer la réunion préparatoire autour des points clés nécessaires à la bonne conduite de la mission.",
      },
    ],
  },
  {
    number: "18",
    path: "/slides/18",
    sourceHeading: "Diapositive 18 : Introduction et état d’avancement",
    title: "Introduction et état d’avancement",
    tone: "green",
    layout: "agenda",
    blocks: [
      { type: "heading", text: "1. Introduction et rappel des objectifs" },
      {
        type: "paragraph",
        text: "Présenter le contexte général de la mission, rappeler les objectifs poursuivis et préciser les résultats attendus de la réunion préparatoire.",
      },
      { type: "heading", text: "2. État des lieux de l’avancement de la mission" },
      {
        type: "paragraph",
        text: "Faire le point sur les activités déjà réalisées, les résultats obtenus, les contraintes rencontrées et les éléments nécessitant une décision ou un arbitrage.",
      },
    ],
  },
  {
    number: "19",
    path: "/slides/19",
    sourceHeading: "Diapositive 19 : Déploiement et gouvernance",
    title: "Déploiement et gouvernance",
    tone: "blue",
    layout: "agenda",
    blocks: [
      { type: "heading", text: "3. Présentation des étapes du plan de déploiement" },
      {
        type: "paragraph",
        text: "Présenter les grandes étapes du plan de déploiement dans les 26 provinces, en précisant l’approche progressive, les priorités opérationnelles, les besoins par phase et les conditions nécessaires à la réussite du déploiement.",
      },
      { type: "heading", text: "4. Présentation du rôle du comité de pilotage" },
      {
        type: "paragraph",
        text: "Clarifier le rôle du comité de pilotage dans l’encadrement stratégique, le suivi institutionnel, la coordination des parties prenantes et la validation des grandes orientations de la mission.",
      },
    ],
  },
  {
    number: "20",
    path: "/slides/20",
    sourceHeading: "Diapositive 20 : Prérequis urgents",
    title: "Prérequis urgents",
    tone: "red",
    layout: "cards",
    blocks: [
      { type: "heading", text: "5. Discussion sur les prérequis urgents" },
      {
        type: "paragraph",
        text: "Examiner les prérequis à traiter avant la poursuite effective des activités, notamment :",
      },
      {
        type: "bulletList",
        items: [
          "La disponibilité et la sécurisation du matériel ;",
          "Le dédouanement et les éventuelles démarches d’exonération ;",
          "La préparation de la nouvelle base de données ;",
          "La clarification du cadre institutionnel ;",
          "La validation des responsabilités des différentes parties prenantes.",
        ],
      },
    ],
  },
  {
    number: "21",
    path: "/slides/21",
    sourceHeading: "Diapositive 21 : Besoins financiers et plaidoirie",
    title: "Besoins financiers et plaidoirie",
    tone: "gold",
    layout: "agenda",
    blocks: [
      { type: "heading", text: "6. Examen des besoins financiers" },
      {
        type: "paragraph",
        text: "Présenter les besoins financiers prioritaires liés à la continuité de la mission, notamment le contrat complémentaire des cartes biométriques, le solde du premier contrat ABA et le budget de déploiement dans les 26 provinces.",
      },
      { type: "heading", text: "7. Préparation de la plaidoirie pour la réunion du 8 juillet" },
      {
        type: "paragraph",
        text: "Structurer les arguments à présenter au ministère du Budget et au ministère des Finances, en mettant en évidence l’importance stratégique de la mission, son impact sur la modernisation de la Police nationale congolaise et l’urgence de la mobilisation des ressources.",
      },
    ],
  },
  {
    number: "22",
    path: "/slides/22",
    sourceHeading: "Diapositive 22 : Conclusion et prochaines actions",
    title: "Conclusion et prochaines actions",
    tone: "green",
    layout: "decision",
    blocks: [
      { type: "heading", text: "8. Conclusion et prochaines actions" },
      {
        type: "paragraph",
        text: "Valider les décisions retenues, répartir les responsabilités, fixer les délais d’exécution et confirmer les prochaines étapes.",
      },
      {
        type: "paragraph",
        text: "Une attention particulière devra être portée à la préparation de la démonstration prévue le samedi 27 juin 2026.",
      },
    ],
  },
];

export function getSlideIndex(path: string) {
  return slides.findIndex((slide) => slide.path === path);
}

export function getSlideByNumber(number: string) {
  return slides.find((slide) => slide.number === number);
}
