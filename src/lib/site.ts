function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  // Vercel automatically provides production/preview deployment hostnames.
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelHost) {
    const host = vercelHost.replace(/^https?:\/\//, "").replace(/\/+$/, "");
    return `https://${host}`;
  }

  return "http://localhost:3000";
}

const resolvedUrl = resolveSiteUrl();

export const site = {
  name: "EduNest",
  tagline: "Your nest for finding the right boarding school in India",
  description:
    "EduNest helps Indian and NRI families discover, compare, and shortlist the best boarding schools in India. Explore CBSE, ICSE, IB and Cambridge residential schools with fees, ratings, curriculum, hostel facilities, and admissions guidance in one trusted place.",
  url: resolvedUrl,
  locale: "en_IN",
  country: "India",
  twitter: "@edunestindia",
  // Lead generation only — do not expose personal/direct phone numbers publicly.
  counsellorLabel: "Talk to a Counsellor",
  counsellorHref: "/counselling",
};

export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
