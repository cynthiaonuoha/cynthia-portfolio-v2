# Cynthia Onuoha Portfolio

Personal developer portfolio for Cynthia Onuoha, a Backend Engineer building REST APIs in C#/.NET on PostgreSQL, wired to React interfaces. Terminal-inspired design with sections for About, Skills, Experience, and Projects, plus a downloadable resume.

**Live site:** https://cynthia-portfolio-v2.vercel.app/

## Tech Stack

- [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router): full-stack React framework
- [Vite](https://vitejs.dev/): build tool and dev server
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/): accessible component primitives
- [TypeScript](https://www.typescriptlang.org/)
- [Bun](https://bun.sh/): package manager and runtime

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed (`curl -fsSL https://bun.sh/install | bash` on Mac/Linux, or `powershell -c "irm bun.sh/install.ps1 | iex"` on Windows)

### Installation

```sh
git clone https://github.com/cynthiaonuoha/cynthia-portfolio-v2.git
cd cynthia-portfolio-v2
bun install
```

### Development

```sh
bun run dev
```

The site will be available at the local URL printed in your terminal (typically `http://localhost:3000`).

### Build

```sh
bun run build
```

### Other scripts

```sh
bun run preview   # preview the production build locally
bun run lint       # run ESLint
bun run format     # format code with Prettier
```

## Project Structure

```
src/
  components/portfolio/   # Hero, Nav, Sections: main page components
  assets/                  # static assets
public/
  Cynthia_Onuoha_CV.pdf    # downloadable resume
```

## Deployment

This project deploys cleanly to [Vercel](https://vercel.com):

- Framework Preset: Vite
- Build Command: `bun run build`
- Output Directory: `dist`
- Install Command: `bun install`

## Contact

- GitHub: [github.com/cynthiaonuoha](https://github.com/cynthiaonuoha)
- LinkedIn: [linkedin.com/in/cynthia-onuoha-072b18201](https://ng.linkedin.com/in/cynthia-onuoha-072b18201)
- Email: cynthiaonuohaa@gmail.com
