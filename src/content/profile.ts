import type { Profile } from "@/lib/types";

/**
 * Who you are. This drives the hero, the /story page, and the footer.
 */
export const profile: Profile = {
  name: "Arcan Caglayan",
  role: "Backend Software Developer",
  location: "Ankara, Türkiye · open to Toronto & remote",
  shortBio:
    "I build and maintain secure, production web applications with ASP.NET Core, " +
    "Node.js, and PostgreSQL for public-sector and enterprise clients. I care about " +
    "data integrity, server-side authorization, and code I can explain.",
  story: [
    "I studied Software Engineering Technology – AI at Centennial College in Toronto, " +
      "and a co-op there turned into real production work: building LLM features at an " +
      "ed-tech startup (Factors Education, formerly AI Amplified). That's where I learned " +
      "to ship — RAG pipelines, prompt engineering for live agents, and streaming APIs on AWS.",
    "Today I'm a backend developer at OTEK Yazılım in Ankara, working on public-sector " +
      "systems people actually depend on: an emergency-services information system for " +
      "İstanbul (İBB) and a national environmental-competency certification platform. The " +
      "work is ASP.NET Core, PostgreSQL, and a lot of care about correctness — I've closed " +
      "PII leaks and IDOR gaps, moved authorization to the server side, and learned to " +
      "escalate a spec conflict with cited evidence rather than guess.",
    "I like backend problems where the stakes are real: data integrity, authorization, " +
      "and systems that can't quietly do the wrong thing. I'm heading deeper into secure, " +
      "well-modelled backends while keeping one foot in the AI/ML work where I started. " +
      "Open to backend roles in Toronto and remote.",
  ],
  email: "arcanthedeveloper@outlook.com",
  socials: [
    { label: "GitHub", href: "https://github.com/SaturnWave", handle: "@SaturnWave" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/realsoftwareengineer/" },
  ],
};
