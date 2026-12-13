import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import InteractiveLab from "@/components/InteractiveLab";
import Section from "@/components/Section";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import RevealObserver from "@/components/RevealObserver";
import { SITE } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vaibhav3000.github.io";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const homeUrl = new URL(`${basePath}/`, siteUrl).toString();

const iisc = {
  "@type": "CollegeOrUniversity",
  name: "Indian Institute of Science (IISc), Bangalore",
  url: "https://iisc.ac.in/",
};

// ProfilePage + Person tells search engines this page is about one person and
// ties it to the same person's GitHub, LinkedIn, Kaggle and LeetCode profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: homeUrl,
  name: `${SITE.name} | ${SITE.role} Portfolio`,
  mainEntity: {
    "@type": "Person",
    "@id": `${homeUrl}#person`,
    name: SITE.name,
    givenName: "Vaibhav",
    familyName: "Mahore",
    alternateName: "vaibhav3000",
    url: homeUrl,
    jobTitle: SITE.role,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    sameAs: [SITE.links.github, SITE.links.linkedin, SITE.links.kaggle, SITE.links.leetcode],
    alumniOf: iisc,
    affiliation: iisc,
    knowsAbout: [
      "Machine learning",
      "Deep learning",
      "State space models",
      "Mamba",
      "LLM evaluation",
      "Retrieval-augmented generation",
      "AI agents",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-scene" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Section
          id="lab"
          index="02"
          label="Interactive lab"
          title="Watch the systems run."
          lede="Play, step, and reset each one - teaching schematics on top, measured numbers underneath."
        >
          <InteractiveLab />
        </Section>
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Cursor />
      <RevealObserver />
    </>
  );
}
