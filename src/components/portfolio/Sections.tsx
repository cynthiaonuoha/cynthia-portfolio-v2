import {
  certifications,
  experience,
  facts,
  profile,
  projects,
  skillGroups,
  smallBuilds,
} from "@/data/portfolio";
import { Chip, Reveal, Section } from "./primitives";
import { GithubRepos } from "./GithubRepos";


export function About() {
  return (
    <Section id="about" index="01" title="about">
      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <p className="text-base leading-relaxed text-muted-foreground">{profile.summary}</p>
        </Reveal>
        <Reveal delay={80}>
          <dl className="rounded-md border border-border bg-surface p-5">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5 py-2">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  {fact.label}
                </dt>
                <dd className="text-sm text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" index="02" title="skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.label} delay={i * 50}>
            <div className="rounded-md border border-border bg-surface p-5">
              <p className="font-mono text-xs text-accent">// {group.label}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="03" title="experience">
      <ol className="relative border-l border-border pl-6 md:pl-8">
        {experience.map((job, i) => (
          <li key={job.org} className="pb-10 last:pb-0">
            <Reveal delay={i * 60}>
              <span
                className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <p className="font-mono text-xs text-muted-foreground">{job.period}</p>
              <h3 className="mt-1 font-mono text-lg text-foreground">{job.role}</h3>
              <p className="text-sm text-accent">{job.org}</p>
              <ul className="mt-3 space-y-2">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-mono text-accent" aria-hidden="true">
                      ›
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="04" title="projects">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 60}>
            <article className="h-full rounded-md border border-border bg-surface p-5 transition-colors hover:border-border-strong">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                {project.kind}
              </p>
              <h3 className="mt-2 font-mono text-lg text-foreground">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={80}>
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-md border border-border bg-surface p-5">
          <p className="font-mono text-xs text-accent">// also built</p>
          {smallBuilds.map((build) => (
            <Chip key={build}>{build}</Chip>
          ))}
        </div>
      </Reveal>

      <GithubRepos />
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" index="05" title="certifications">
      <ul className="divide-y divide-border rounded-md border border-border bg-surface">
        {certifications.map((cert, i) => (
          <li key={cert.name}>
            <Reveal delay={i * 40}>
              <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-foreground">{cert.name}</p>
                  <p className="text-xs text-muted-foreground">{cert.org}</p>
                </div>
                <span className="font-mono text-xs text-accent">{cert.year}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" index="06" title="contact">
      <Reveal>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          Open to full-stack engineering roles, remote or on-site. The fastest way to reach me is
          email.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-block break-all font-mono text-lg text-accent underline-offset-4 hover:underline sm:text-2xl md:text-3xl"
        >
          {profile.email}
        </a>
        <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
          <a
            href="/Cynthia_Onuoha_CV.pdf"
            download="Cynthia_Onuoha_CV.pdf"
            className="accent-glow rounded-sm bg-accent px-5 py-2.5 font-mono text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            ↓ download resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm border border-border px-4 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:border-accent hover:text-accent"
          >
            github
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm border border-border px-4 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:border-accent hover:text-accent"
          >
            linkedin
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="rounded-sm border border-border px-4 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {profile.phone}
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-5xl px-5 sm:px-6">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.shortName} · built with C#-shaped patience.
        </p>
      </div>
    </footer>
  );
}
