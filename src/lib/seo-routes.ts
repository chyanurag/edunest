export const boardRoutes: Array<{
  slug: string;
  board: string;
  title: string;
  tagline: string;
  intro: string;
  strengths: string[];
}> = [
  {
    slug: "cbse",
    board: "CBSE",
    title: "CBSE Boarding Schools",
    tagline: "NCERT curriculum with strong JEE, NEET & CUET preparation",
    intro: "Central Board of Secondary Education (CBSE) boarding schools follow India's national curriculum and are a popular choice for families targeting national entrance examinations such as JEE Main & Advanced, NEET, CUET, and NDA.",
    strengths: ["NCERT-aligned syllabus", "Strong JEE/NEET/CUET coaching ecosystem", "Uniform national academic standard", "Wide choice of campuses across India"],
  },
  {
    slug: "icse",
    board: "ICSE (CISCE)",
    title: "ICSE (CISCE) Boarding Schools",
    tagline: "Broad, balanced curriculum with strong English focus",
    intro: "Council for the Indian School Certificate Examinations (CISCE) boarding schools offer a comprehensive syllabus with strong emphasis on English language, analytical skills, and internal assessments.",
    strengths: ["Detailed, well-rounded syllabus", "Strong English & communication focus", "Balanced arts, science and commerce streams", "Accepted by universities in India and abroad"],
  },
  {
    slug: "ib",
    board: "IB",
    title: "IB (International Baccalaureate) Boarding Schools",
    tagline: "Inquiry-led global education for university pathways",
    intro: "International Baccalaureate (IB) residential schools emphasise inquiry-based learning, critical thinking, research (Extended Essay), and community engagement (CAS), preparing students for universities worldwide.",
    strengths: ["Internationally recognised qualification", "Research, writing and critical thinking focus", "Strong pathway to global universities", "Holistic learner profile (CAS & TOK)"],
  },
  {
    slug: "cambridge-igcse",
    board: "Cambridge IGCSE",
    title: "Cambridge IGCSE Boarding Schools",
    tagline: "International Cambridge pathway leading to A-Levels / AICE",
    intro: "Cambridge International (Cambridge IGCSE and International A Levels) boarding schools offer flexible subject choices and internationally benchmarked examinations suited to both Indian and overseas higher education.",
    strengths: ["Globally benchmarked assessment", "Wide subject flexibility", "Strong preparation for A-Levels and universities", "Popular with NRI and internationally mobile families"],
  },
  {
    slug: "state-board",
    board: "State Board",
    title: "State Board Boarding Schools",
    tagline: "Regional curriculum aligned to state education boards",
    intro: "State Board residential schools follow the curriculum prescribed by the respective state education board and are a strong fit for families prioritising regional state entrance examinations and state university pathways.",
    strengths: ["Aligned to state board examinations", "Often lower annual fee structures", "Regional language and state syllabus context", "Suitable for state CET / local university goals"],
  },
];

export function getBoardRoute(slug: string) {
  return boardRoutes.find((b) => b.slug === slug.toLowerCase());
}

export function stateToSlug(state: string) {
  return state.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function slugToStateParam(slug: string, allStates: string[]) {
  const match = allStates.find((s) => stateToSlug(s) === slug.toLowerCase());
  return match || null;
}
