export const siteOrigin = "https://gmsmicro.com";
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gitamo Microelectronics Solutions",
  url: siteOrigin + "/",
  logo: siteOrigin + "/brand/gms-logo-header-transparent.webp",
};

export const pages = [
  ["/", "Gitamo Microelectronics Solutions | Resilient Edge Electronics", "Explore GMS / ARC, an engineering architecture for rugged edge computing, electromagnetic resilience, thermal-aware packaging, and long-life electronics."],
  ["/platform/", "GMS / ARC Platform | Resilient Edge Electronics", "See how ARC combines protected interfaces, edge processing, thermal-aware packaging, and electronic lifecycle adaptation in one engineering architecture."],
  ["/portfolio/", "ARC Portfolio | Core, Guard, Flux and Bridge", "Compare the four ARC engineering architectures for edge intelligence, electromagnetic resilience, thermal-aware packaging, and electronics continuity."],
  ["/applications/", "Rugged Electronics Applications | GMS", "Explore applications for rugged edge intelligence and long-life electronics across industrial, aerospace, research, and demanding operating environments."],
  ["/engineering/", "Microelectronics Engineering and Integration | GMS", "Review the GMS engineering process for system requirements, prototyping, testing, qualification support, and electronics sustainment."],
  ["/company/", "About Gitamo Microelectronics Solutions | GMS", "Learn about the mission, vision, and approach of Gitamo Microelectronics Solutions for resilient edge systems and long-life microelectronics."],
  ["/contact/", "Contact Gitamo Microelectronics Solutions", "Prepare a non-sensitive brief for an ARC architecture discussion, a custom microelectronics engineering project, or a partnership inquiry."],
  ["/products/core/", "ARC Core | Rugged Edge Computing", "Explore ARC Core architecture for local inference, sensor processing, and application-defined computing in demanding environments."],
  ["/products/guard/", "ARC Guard | Electromagnetic Resilience", "Explore ARC Guard engineering for protected power and signal interfaces, shielding, grounding, and application-specific verification."],
  ["/products/flux/", "ARC Flux | Thermal-Aware Microelectronics Packaging", "Explore ARC Flux for heat flow, interposers, substrate integration, and thermal-aware microelectronics packaging."],
  ["/products/bridge/", "ARC Bridge | Electronics Lifecycle Engineering", "Explore ARC Bridge for authorized interface adaptation, component migration, and verification of long-life electronic systems."],
].map(([path, title, description]) => ({ path, title, description }));
