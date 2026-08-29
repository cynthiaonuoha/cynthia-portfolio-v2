import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import {
  About,
  Certifications,
  Contact,
  Experience,
  Footer,
  Projects,
  Skills,
} from "@/components/portfolio/Sections";
import { profile } from "@/data/portfolio";

const siteUrl = "https://cynthiaonuohaportfolio.lovable.app/";
const title = "Cynthia Onuoha · Full-Stack Developer (C#, .NET, React)";
const description =
  "Portfolio of Cynthia Onuoha, a full-stack developer in Abuja, Nigeria building REST APIs in C# with PostgreSQL and React interfaces. Experience, projects, and downloadable resume.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:site_name", content: "Cynthia Onuoha" },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: profile.avatar },
      { property: "og:image:alt", content: "Portrait of Cynthia Onuoha, full-stack developer" },
      { property: "og:image:width", content: "460" },
      { property: "og:image:height", content: "460" },
      { property: "profile:first_name", content: "Cynthia" },
      { property: "profile:last_name", content: "Onuoha" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: profile.avatar },
      { name: "twitter:image:alt", content: "Portrait of Cynthia Onuoha, full-stack developer" },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.role,
          email: `mailto:${profile.email}`,
          image: profile.avatar,
          url: profile.github,
          sameAs: [profile.github, profile.linkedin],
          address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
          alumniOf: { "@type": "CollegeOrUniversity", name: "Covenant University" },
        }),
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
