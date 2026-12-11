/**
 * The one file to personalise. Name, sidebar profile, links, navigation and
 * research interests all come from here. Anything left as an empty string is
 * simply not shown, so an unfilled link never ships as a dead link.
 */

export const SITE = {
  /** Shown in the header and at the end of every page title. */
  name: "Steve Nguyen",
  /** Browser-tab title of the home page. */
  title: "Steve Nguyen (QN) · Research",
  description:
    "Steve Nguyen's research site: essays, projects and publications on LLM agents, knowledge graphs, AI security and whatever comes next.",
  lang: "en",
  locale: "en_US",
  /** Sister site, linked from the sidebar, footer and empty states. */
  garden: "https://garden.mz7x.com",
};

/** The profile card in the left sidebar (like an academic homepage). */
export const PROFILE = {
  name: "Steve Nguyen",
  aka: "QN",
  /** Shown in the avatar tile when no photo is set. */
  initials: "QN",
  /**
   * Your photo. Put a square image in /public (for example public/avatar.jpg)
   * and set this to "/avatar.jpg". Leave empty to show the initials tile.
   */
  avatar: "",
  role: "Researcher",
  /** One or two short lines under the role, such as a lab and a university. */
  affiliation: ["AI systems & security"],
  /** One sentence. It opens the home page under your name. */
  tagline: "Researcher in AI systems and security, and endlessly curious about everything else.",
};

/**
 * Sidebar and contact links. Order is display order. `icon` is one of the
 * names in src/components/Icon.astro. Email is written as a plain address.
 */
export const LINKS: { label: string; href: string; icon: string }[] = [
  { label: "GitHub", href: "https://github.com/Mz7x", icon: "github" },
  { label: "Digital garden", href: SITE.garden, icon: "garden" },
  { label: "Google Scholar", href: "", icon: "scholar" },
  { label: "ORCID", href: "", icon: "orcid" },
  { label: "LinkedIn", href: "", icon: "linkedin" },
  { label: "Email", href: "", icon: "email" },
];

/** Top navigation. Paths are site-relative; the base path is added for you. */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Essays", href: "/essays/" },
  { label: "Projects", href: "/projects/" },
  { label: "Publications", href: "/publications/" },
  { label: "CV", href: "/cv/" },
  { label: "Contact", href: "/contact/" },
];

/** Research interests on the home page. Add, remove, reorder freely. */
export const INTERESTS = [
  {
    title: "LLM agents and RAG",
    blurb: "Tool use, planning, retrieval-augmented generation, GraphRAG, and how to evaluate agents honestly.",
  },
  {
    title: "Knowledge graphs",
    blurb: "Ontologies, RDF/OWL, SPARQL and linked data, and how structured knowledge can ground language models.",
  },
  {
    title: "AI security",
    blurb: "Prompt injection, jailbreaks, data poisoning, the OWASP Top 10 for LLM apps, and AI red teaming.",
  },
  {
    title: "Defensive security",
    blurb: "Detection engineering, incident response, threat hunting and threat intelligence.",
  },
  {
    title: "Web security",
    blurb: "Web application testing and the OWASP Top 10 for the web.",
  },
];

/**
 * How your name is written in citations. `highlight` lists every spelling of
 * your name in author lists, so publications can show it in bold.
 */
export const CITATION = {
  apa: "Nguyen, S.",
  bibtex: "Nguyen, Steve",
  highlight: ["Steve Nguyen", "S. Nguyen", "Nguyen, S.", "Nguyen, Steve"],
};

/**
 * The banner across the top of every page. Leave `image` empty for the
 * generated constellation, or point it at a wide photo in /public, such as
 * "/banner.jpg" (about 2000×400 works well).
 */
export const BANNER = {
  image: "",
  imageAlt: "",
  caption: "Fig. 01 · open questions, loosely connected",
};
