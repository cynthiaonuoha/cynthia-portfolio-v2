import { useQuery } from "@tanstack/react-query";
import { profile } from "@/data/portfolio";
import { Reveal } from "./primitives";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};

async function fetchRepos(): Promise<Repo[]> {
  const res = await fetch(
    `https://api.github.com/users/${profile.githubHandle}/repos?sort=updated&per_page=12`,
  );
  if (!res.ok) throw new Error("github unavailable");
  const data = (await res.json()) as Repo[];
  return data.filter((repo) => !repo.fork).slice(0, 6);
}

export function GithubRepos() {
  const { data } = useQuery({
    queryKey: ["github-repos", profile.githubHandle],
    queryFn: fetchRepos,
    staleTime: 1000 * 60 * 30,
    retry: false,
  });

  if (!data || data.length === 0) return null;

  return (
    <Reveal delay={80}>
      <div className="mt-10">
        <div className="mb-4 flex items-baseline justify-between">
          <p className="font-mono text-xs text-accent">// latest on github</p>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
          >
            @{profile.githubHandle} →
          </a>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {data.map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="flex h-full flex-col rounded-md border border-border bg-surface p-4 transition-colors hover:border-accent"
              >
                <span className="font-mono text-sm text-foreground">{repo.name}</span>
                {repo.description ? (
                  <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {repo.description}
                  </span>
                ) : null}
                <span className="mt-3 flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
                  {repo.language ? <span>{repo.language}</span> : null}
                  <span>★ {repo.stargazers_count}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
