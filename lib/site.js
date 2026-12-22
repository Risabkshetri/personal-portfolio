// Single source of truth for identity, URLs, and social profiles.
// Used by metadata, JSON-LD, RSS, sitemap, and /llms.txt.

export const site = {
  name: "Rishab Chhetri",
  url: "https://rishabchhetri.in",
  domain: "rishabchhetri.in",
  // Browser tab / search / social title. Name + role + domain of work.
  title: "Rishab Chhetri: Founder of Zobique | AI Systems and Automation",
  // Achievement-first, no adjectives. Verifiable in one click each.
  positioning:
    "I build AI systems that get deployed. The job-matching and skill-gap engine I built is integrated with India's National Career Service (NCS). I run Zobique Labs, an AI automation studio whose agents run in production inside real businesses, while finishing my B.Tech.",
  shortBio:
    "Founder of Zobique. Built a job-matching engine integrated with India's NCS; runs Zobique Labs, an AI automation studio. Book a consultation.",
  email: "ceo@zobique.com",
  // Booking runs on Cal.com itself; there is no booking API on this site.
  booking: {
    slug: "rishab-chhetri-zpqgip/1-1-with-rishab-chhetri",
    url: "https://cal.com/rishab-chhetri-zpqgip/1-1-with-rishab-chhetri",
  },
  indiaToday:
    "https://www.indiatoday.in/education-today/how-i-made-it/story/how-a-btech-student-turned-friends-career-questions-into-the-ai-startup-zobique-2949089-2026-07-16",
  socials: {
    linkedin: "https://www.linkedin.com/in/rishab-chhetri/",
    x: "https://x.com/risab_kshetri",
    github: "https://github.com/Risabkshetri",
    topmate: "https://topmate.io/rishab_chhetri",
  },
  org: {
    name: "Zobique",
    url: "https://www.zobique.com",
    labs: "https://www.zobiquelabs.com",
  },
};

export const sameAs = [
  site.socials.linkedin,
  site.socials.x,
  site.socials.github,
  site.socials.topmate,
];

// Person: scoped to homepage + about, not sitewide, so it reads as one
// entity claim rather than repeated boilerplate on every page.
export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Founder & AI Engineer",
  worksFor: { "@type": "Organization", name: site.org.name, url: site.org.url },
  sameAs,
  description: site.shortBio,
  // Ways to reach / book him, as structured data crawlers can read.
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "consultation",
    email: site.email,
    url: site.booking.url,
    availableLanguage: ["English", "Hindi"],
  },
  potentialAction: {
    "@type": "ScheduleAction",
    name: "Schedule a consultation",
    target: site.booking.url,
  },
};

// WebSite: homepage only.
export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};
