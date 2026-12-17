import type { SiteContent } from "@/lib/content-types";
import { safeUrl } from "@/lib/utils";
import { SocialIcon } from "./icons";

export function Footer({ content }: { content: SiteContent }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {content.profile.name}. All rights reserved.
        </p>
        <ul className="flex gap-4">
          {content.socials.map((s, i) => {
            const href = safeUrl(s.url);
            return href ? (
              <li key={`${s.icon}-${i}`}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:text-accent">
                  <SocialIcon name={s.icon} size={18} />
                </a>
              </li>
            ) : null;
          })}
        </ul>
      </div>
    </footer>
  );
}
