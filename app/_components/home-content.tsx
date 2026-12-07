import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import GlitchText from "@/components/revamps/GlitchText";
import { cn } from "@/lib/utils";

const FARM_URL = "https://farmjs.dev";
const DOCS_URL = "https://docs.farming-labs.dev";
const ASSISTANT_UI_URL = "https://www.assistant-ui.com/docs";

const PROJECTS: { name: string; note: string; href: string }[] = [
  { name: "Farm.js", note: "Full-stack framework", href: FARM_URL },
  { name: "@farming-labs/docs", note: "Docs framework", href: DOCS_URL },
  {
    name: "@farming-labs/orm",
    note: "One schema, many outputs",
    href: "https://orm.farming-labs.dev",
  },
  {
    name: "Polyroute",
    note: "Routes in Rust, Go, Python",
    href: "https://github.com/farming-labs/polyroute",
  },
  {
    name: "Modebox",
    note: "Code mode, sandboxed",
    href: "https://modebox.farming-labs.dev",
  },
  {
    name: "Agent Unit",
    note: "Durable agent runs",
    href: "https://github.com/farming-labs/agent-unit",
  },
  {
    name: "Vigent",
    note: "Agent harnesses in Vim",
    href: "https://vigent.farming-labs.dev",
  },
  {
    name: "Grag",
    note: "GraphRAG for TypeScript",
    href: "https://grag.farming-labs.dev",
  },
  {
    name: "Graft",
    note: "Sans and mono typeface",
    href: "https://graft.farming-labs.dev",
  },
  {
    name: "FarmUI",
    note: "Headless UI library",
    href: "https://github.com/farming-labs/farm-ui",
  },
];

const PERSONAL_LINKS: { label: string; href: string }[] = [
  { label: "x", href: "https://x.com/KinfishT" },
  { label: "website", href: "https://kinfish.dev" },
  { label: "brand", href: "/brand" },
];

const focusRing =
  "rounded-[2px] outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-zinc-300";

function formatStars(count: number) {
  if (count < 1000) return String(count);
  const thousands = count / 1000;
  return `${thousands < 10 ? thousands.toFixed(1).replace(/\.0$/, "") : Math.round(thousands)}k`;
}

function NavLinks({
  farmStars,
  className,
}: {
  farmStars: number | null;
  className?: string;
}) {
  const linkClass = cn(
    "py-2 text-zinc-400 transition-colors duration-150 hover:text-zinc-100",
    focusRing,
  );

  return (
    <nav aria-label="Projects and contact" className={className}>
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-code text-xs">
        <li>
          <a href={FARM_URL} className={cn(linkClass, "inline-flex items-center gap-1.5")}>
            Farm.js
            {farmStars !== null ? (
              <span className="inline-flex items-center gap-1 text-zinc-500">
                <Star className="size-3 fill-current" strokeWidth={1.5} aria-hidden />
                <span className="sr-only">GitHub stars:</span>
                {formatStars(farmStars)}
              </span>
            ) : null}
          </a>
        </li>
        <li>
          <a href={DOCS_URL} className={linkClass}>
            Docs
          </a>
        </li>
        <li>
          <a href="https://github.com/farming-labs" className={linkClass}>
            GitHub
          </a>
        </li>
        <li>
          <a href="mailto:contact@farming-labs.dev" className={linkClass}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}

export function HomeContent({ farmStars }: { farmStars: number | null }) {
  const inlineLink = cn(
    "text-zinc-200 underline decoration-zinc-500 underline-offset-4 transition-colors duration-150 hover:text-zinc-50 hover:decoration-zinc-400",
    focusRing,
  );

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col px-4 sm:px-8 md:px-12">
      <header className="flex items-center justify-between gap-6 pt-6 sm:pt-8">
        <Link
          href="/"
          aria-label="Farming Labs home"
          className={cn("flex items-center gap-3", focusRing)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-dark.svg"
            alt=""
            width={161}
            height={152}
            className="h-6 w-auto"
          />
          <div aria-hidden>
            <GlitchText
              speed={1}
              enableShadows
              autoIntervalSec={10}
              autoBurstSec={2.2}
              className="text-2xl leading-none"
            >
              Farming Labs
            </GlitchText>
          </div>
        </Link>
        <NavLinks farmStars={farmStars} className="hidden sm:block" />
      </header>

      <div className="flex-1 pb-16 pt-16 sm:pt-[18vh]">
        <h1 className="sr-only">Farming Labs</h1>
        <p className="max-w-5xl font-code text-lg leading-snug tracking-tight sm:text-xl md:text-2xl">
          <span className="block text-zinc-100">
            Farming Labs is an open source lab building frameworks and tools
            for apps that people and AI agents both use.
          </span>
          <span className="block text-zinc-400">
            We make{" "}
            <a href={FARM_URL} className={inlineLink}>
              Farm.js
            </a>
            , a full-stack framework for the web and agents, and{" "}
            <a href={DOCS_URL} className={inlineLink}>
              @farming-labs/docs
            </a>
            , the docs framework behind{" "}
            <a href={ASSISTANT_UI_URL} className={inlineLink}>
              assistant-ui
            </a>
            . Everything is MIT-licensed and built in public.
          </span>
        </p>

        <section aria-labelledby="projects-heading" className="mt-14 sm:mt-20">
          <h2
            id="projects-heading"
            className="font-code text-[11px] uppercase tracking-wider text-zinc-500"
          >
            Projects
          </h2>
          <ul className="mt-4 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-2 sm:gap-x-10">
            {PROJECTS.map((project) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  className={cn("group block py-1.5 font-code", focusRing)}
                >
                  <span className="flex items-center gap-1 break-all text-[13px] text-zinc-100 transition-colors duration-150 group-hover:text-white sm:text-sm">
                    {project.name}
                    <ArrowUpRight
                      className="size-3 shrink-0 opacity-0 transition-opacity duration-150 group-hover:opacity-60 group-focus-visible:opacity-60"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </span>
                  <span className="mt-0.5 block text-[11px] text-zinc-500 sm:text-xs">
                    {project.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="flex flex-col gap-2 border-t border-white/10 py-5 font-code text-xs sm:flex-row sm:items-center sm:justify-between">
        <NavLinks farmStars={farmStars} className="sm:hidden" />
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-zinc-500">
          {PERSONAL_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={cn(
                  "inline-block py-2 transition-colors duration-150 hover:text-zinc-200",
                  focusRing,
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
