import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { navLinks, site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border-hairline bg-bg-primary py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:px-10 md:text-left">
        <p className="text-sm text-text-muted">© 2026 {site.name}</p>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs uppercase tracking-[0.12em] text-text-muted transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-text-muted transition-colors hover:text-accent"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-text-muted transition-colors hover:text-accent"
          >
            <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-text-muted/70">Designed &amp; Developed by {site.name}</p>
    </footer>
  );
}
