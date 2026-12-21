import type { Localized } from "./types";

// DPP4EU 2027: European Conference on Digital Product Passports.
// Facts confirmed by the organisers (December 2026). Previous-edition facts come from digipassforum.eu.

export const dpp4eu2027 = {
  startDate: "2027-06-11",
  endDate: "2027-06-12",
  dates: { en: "11–12 June 2027", fr: "11–12 juin 2027" } as Localized,
  venue: {
    name: "Albert Borschette Conference Centre (CCAB)",
    street: "Rue Froissart 36",
    postalCode: "1040",
    city: { en: "Brussels", fr: "Bruxelles" } as Localized,
    country: { en: "Belgium", fr: "Belgique" } as Localized,
  },
  fees: { members: 250, nonMembers: 400 },
  contactEmail: "info@digipassforum.eu",
  livestream2026: "https://www.youtube.com/live/w1EN8lSspqg",
  archiveUrl: "https://digipassforum.eu/",
};

export const dppPillars: { t: Localized; d: Localized }[] = [
  { t: { en: "Policy and regulation", fr: "Politique et réglementation" }, d: { en: "ESPR, the Batteries Regulation and the delegated acts that define passport data.", fr: "L’ESPR, le règlement Batteries et les actes délégués qui définissent les données du passeport." } },
  { t: { en: "Scientific research", fr: "Recherche scientifique" }, d: { en: "Results from Horizon Europe, COST and national projects.", fr: "Résultats des projets Horizon Europe, COST et nationaux." } },
  { t: { en: "Industrial implementation", fr: "Mise en œuvre industrielle" }, d: { en: "Platforms, pilots and case studies across sectors.", fr: "Plateformes, pilotes et études de cas dans tous les secteurs." } },
  { t: { en: "Digital technologies", fr: "Technologies numériques" }, d: { en: "Interoperability, data spaces, identifiers and semantic models.", fr: "Interopérabilité, espaces de données, identifiants et modèles sémantiques." } },
  { t: { en: "Sustainability and circularity", fr: "Durabilité et circularité" }, d: { en: "Reuse, repair, recycling and safe-and-sustainable-by-design.", fr: "Réemploi, réparation, recyclage et conception sûre et durable (SSbD)." } },
];

export const dppThemes: { t: Localized; d: Localized }[] = [
  { t: { en: "European DPP Regulation and ESPR", fr: "Réglementation européenne du DPP et ESPR" }, d: { en: "The policy framework and what it requires of products and operators.", fr: "Le cadre politique et ce qu’il exige des produits et des opérateurs." } },
  { t: { en: "DPP Architecture and Interoperability", fr: "Architecture et interopérabilité du DPP" }, d: { en: "System architecture, data exchange and the CEN-CLC JTC 24 standards.", fr: "Architecture système, échange de données et normes du CEN-CLC JTC 24." } },
  { t: { en: "Materials Data and Digitalisation", fr: "Données matériaux et numérisation" }, d: { en: "Materials informatics, FAIR data and the Materials Commons.", fr: "Informatique des matériaux, données FAIR et Materials Commons." } },
  { t: { en: "Industrial Implementation and Use Cases", fr: "Mise en œuvre industrielle et cas d’usage" }, d: { en: "Preliminary platforms, software solutions and sector pilots.", fr: "Premières plateformes, solutions logicielles et pilotes sectoriels." } },
  { t: { en: "Sustainability and Circular Economy", fr: "Durabilité et économie circulaire" }, d: { en: "Life cycle assessment, reuse, repair and recycling data.", fr: "Analyse du cycle de vie, données de réemploi, de réparation et de recyclage." } },
  { t: { en: "Standards, Governance and Data Spaces", fr: "Normes, gouvernance et espaces de données" }, d: { en: "Governance models connecting research data spaces with regulation.", fr: "Modèles de gouvernance reliant les espaces de données de recherche à la réglementation." } },
  { t: { en: "AI and Advanced Data Technologies", fr: "IA et technologies de données avancées" }, d: { en: "AI-assisted data integration and automated materials workflows.", fr: "Intégration de données assistée par l’IA et flux de travail automatisés pour les matériaux." } },
  { t: { en: "Traceability and Lifecycle Management", fr: "Traçabilité et gestion du cycle de vie" }, d: { en: "Following products and materials from design to end of life.", fr: "Suivre produits et matériaux de la conception à la fin de vie." } },
];

export const dppKeyDates: { t: Localized; v: Localized }[] = [
  { t: { en: "Call for abstracts opens", fr: "Ouverture de l’appel à résumés" }, v: { en: "1 January 2027", fr: "1er janvier 2027" } },
  { t: { en: "Abstract submission deadline", fr: "Date limite de soumission des résumés" }, v: { en: "30 April 2027", fr: "30 avril 2027" } },
  { t: { en: "Notification of acceptance", fr: "Notification d’acceptation" }, v: { en: "15 May 2027", fr: "15 mai 2027" } },
  { t: { en: "Registration opens", fr: "Ouverture des inscriptions" }, v: { en: "15 May 2027", fr: "15 mai 2027" } },
  { t: { en: "Conference", fr: "Conférence" }, v: { en: "11–12 June 2027", fr: "11–12 juin 2027" } },
];

export const dppDays: { k: Localized; t: Localized }[] = [
  { k: { en: "Day 1 · 11 June 2027", fr: "Jour 1 · 11 juin 2027" }, t: { en: "Opening and thematic sessions", fr: "Ouverture et sessions thématiques" } },
  { k: { en: "Day 2 · 12 June 2027", fr: "Jour 2 · 12 juin 2027" }, t: { en: "Thematic sessions and conclusions", fr: "Sessions thématiques et conclusions" } },
];

export const dppAudience: { t: Localized; d: Localized }[] = [
  { t: { en: "European policymakers and institutions", fr: "Décideurs et institutions européennes" }, d: { en: "Shaping and implementing DPP regulation.", fr: "Élaborer et mettre en œuvre la réglementation du DPP." } },
  { t: { en: "Research and academic organisations", fr: "Organismes de recherche et universités" }, d: { en: "Materials, data and digitalisation research.", fr: "Recherche sur les matériaux, les données et la numérisation." } },
  { t: { en: "Manufacturing and industrial companies", fr: "Entreprises manufacturières et industrielles" }, d: { en: "Preparing products and value chains for passports.", fr: "Préparer produits et chaînes de valeur au passeport." } },
  { t: { en: "Digital technology providers", fr: "Fournisseurs de technologies numériques" }, d: { en: "Platforms, identifiers, data spaces and software.", fr: "Plateformes, identifiants, espaces de données et logiciels." } },
  { t: { en: "Standardisation and certification bodies", fr: "Organismes de normalisation et de certification" }, d: { en: "Turning requirements into harmonised standards.", fr: "Traduire les exigences en normes harmonisées." } },
  { t: { en: "European projects and innovation ecosystems", fr: "Projets européens et écosystèmes d’innovation" }, d: { en: "Sharing results and building on each other’s work.", fr: "Partager les résultats et s’appuyer sur les travaux des autres." } },
];

export const dppPartnerGroups: { t: Localized; items: string[] }[] = [
  { t: { en: "Organisers and co-organisers", fr: "Organisateurs et co-organisateurs" }, items: ["DigiPass CSA", "CIRPASS-2 (2025)", "EuMINe COST Action", "CE-RISE", "CLC SDPP"] },
  { t: { en: "European projects and initiatives", fr: "Projets et initiatives européens" }, items: ["BatCAT", "FULL-MAP", "SAFELOOP", "SALAMANDER", "Battery2030+", "BATT4EU"] },
  { t: { en: "Standardisation", fr: "Normalisation" }, items: ["CEN-CLC JTC 24", "DKE", "AFNOR"] },
];

export const dppLogos: { src: string; alt: string; href?: string; w: number; h: number }[] = [
  { src: "/dpp4eu/logos/digipass.png", alt: "DigiPass CSA", href: "https://ms.hereon.de/digipass/", w: 768, h: 295 },
  { src: "/dpp4eu/logos/data-n-decisions.png", alt: "Data N Decisions", w: 1024, h: 303 },
  { src: "/dpp4eu/logos/eumine.png", alt: "EuMINe COST Action CA22143", href: "https://www.eumine-cost.eu/", w: 225, h: 225 },
];

export const dppProjects2026: string[] = [
  "ABSolEU", "ARGONAUT", "BASE", "BASTA", "BatCAT", "BATT4EU", "Battery2030+", "bi0SpaCE", "BORDERLINK", "CE-RISE", "Chem-X", "CIR4FUN", "CircPlastX", "Circuit4EU", "CIRPASS-2", "DACE", "DATA4CIRC", "DEMOEPR", "DigInTraCE", "DigiPass CSA", "DPP4CD", "EcoTCO", "ELEGANCE", "ENCIRCLE", "EuMINe COST Action", "FACTORY-X", "FULL-MAP", "Growing with Green Steel", "HydraDPP", "IAM4EU Partnership", "IS2H4C", "KupferDigital2", "MACRAMÉ", "MatCHMaker", "MaterialsCommons4EU", "MODENA", "PACE DPP", "PARSEC", "PASSAT", "PINK", "PMD-X-MAPRO", "PSS-Pass", "R-evolve", "RAASCEMAN", "RECONSTRUCT", "rEUman", "SAFELOOP", "SALAMANDER", "Semiconductor-X", "SFI PhysMet", "SMARTchain", "THEROS", "THESEUS", "TRUSTEX", "VIPCOAT",
];

export const dppCommittee: { name: string; org: Localized; photo: string }[] = [
  { name: "Salim Belouettar", org: { en: "DigiPass", fr: "DigiPass" }, photo: "/dpp4eu/team/salim-belouettar.jpg" },
  { name: "Natalia Konchakova", org: { en: "DigiPass", fr: "DigiPass" }, photo: "/dpp4eu/team/natalia-konchakova.jpg" },
  { name: "Martin Schreck", org: { en: "CEN-CLC/JTC 24", fr: "CEN-CLC/JTC 24" }, photo: "/dpp4eu/team/martin-schreck.jpg" },
  { name: "Yvonne Barcelona", org: { en: "ECCA", fr: "ECCA" }, photo: "/dpp4eu/team/yvonne-barcelona.jpg" },
  { name: "Franz Pirker", org: { en: "DigiPass", fr: "DigiPass" }, photo: "/dpp4eu/team/franz-pirker.jpg" },
  { name: "Peter Klein", org: { en: "DigiPass", fr: "DigiPass" }, photo: "/dpp4eu/team/peter-klein.jpg" },
  { name: "Heinz Preisig", org: { en: "Data N Decisions and DigiPass", fr: "Data N Decisions et DigiPass" }, photo: "/dpp4eu/team/heinz-preisig.jpg" },
];

export const dppEditions: { tag: Localized; year: string; when: Localized; where: Localized; items: Localized[] }[] = [
  {
    tag: { en: "First edition", fr: "Première édition" }, year: "DPP4EU 2025",
    when: { en: "16–18 June 2025", fr: "16–18 juin 2025" },
    where: { en: "Albert Borschette Conference Centre, Brussels", fr: "Centre de conférences Albert Borschette, Bruxelles" },
    items: [
      { en: "900+ participants from 55+ EU-funded initiatives", fr: "Plus de 900 participants issus de plus de 55 initiatives financées par l’UE" },
      { en: "Co-organised by DigiPass CSA and CIRPASS-2, under HaDEA management", fr: "Co-organisée par DigiPass CSA et CIRPASS-2, sous la gestion de HaDEA" },
      { en: "Book of abstracts and three days of recordings", fr: "Recueil des résumés et trois jours d’enregistrements" },
      { en: "Presentations, incl. European Commission DG RTD", fr: "Présentations, dont la DG RTD de la Commission européenne" },
    ],
  },
  {
    tag: { en: "Second edition", fr: "Deuxième édition" }, year: "DPP4EU 2026",
    when: { en: "1–3 June 2026", fr: "1er–3 juin 2026" },
    where: { en: "Thon Hotel Bristol Stephanie, Brussels", fr: "Thon Hotel Bristol Stephanie, Bruxelles" },
    items: [
      { en: "3 satellite meetings and 8 sessions", fr: "3 réunions satellites et 8 sessions" },
      { en: "Organised in honour of Professor Heinz Preisig", fr: "Organisée en l’honneur du professeur Heinz Preisig" },
      { en: "Programme and book of abstracts", fr: "Programme et recueil des résumés" },
      { en: "Live stream", fr: "Diffusion en direct" },
    ],
  },
];

export const dppPhotos2025: { src: string; alt: Localized }[] = [
  { src: "/dpp4eu/2025/plenary.jpg", alt: { en: "Plenary room at the Albert Borschette Conference Centre, DPP4EU 2025", fr: "Salle plénière du Centre Albert Borschette, DPP4EU 2025" } },
  { src: "/dpp4eu/2025/espr-session.jpg", alt: { en: "Session on the Ecodesign for Sustainable Products Regulation, 17 June 2025", fr: "Session sur le règlement Écoconception (ESPR), 17 juin 2025" } },
  { src: "/dpp4eu/2025/battery-session.jpg", alt: { en: "Presentation on learnings from battery passports, DPP4EU 2025", fr: "Présentation sur les enseignements des passeports batteries, DPP4EU 2025" } },
  { src: "/dpp4eu/2025/speakers.jpg", alt: { en: "Speakers in front of project posters, DPP4EU 2025", fr: "Intervenants devant les posters des projets, DPP4EU 2025" } },
];

export const dppPhotos2026: { src: string; alt: Localized }[] = [
  { src: "/dpp4eu/2026/honour.jpg", alt: { en: "Opening slide: DPP4EU 2026 is organised in honour of Professor Heinz A. Preisig", fr: "Diapositive d’ouverture : DPP4EU 2026 est organisée en l’honneur du professeur Heinz A. Preisig" } },
  { src: "/dpp4eu/2026/room.jpg", alt: { en: "Full conference room during a DPP4EU 2026 session", fr: "Salle comble lors d’une session de DPP4EU 2026" } },
  { src: "/dpp4eu/2026/audience.jpg", alt: { en: "Participants following a DPP4EU 2026 session", fr: "Participants suivant une session de DPP4EU 2026" } },
  { src: "/dpp4eu/2026/screen.jpg", alt: { en: "DPP4EU 2026 conference room with the DPP4EU logo on screen", fr: "Salle de DPP4EU 2026 avec le logo DPP4EU à l’écran" } },
];
