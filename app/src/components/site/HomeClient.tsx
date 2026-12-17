"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { fetchContent } from "@/lib/api";
import type { SiteContent } from "@/lib/content-types";
import { About } from "./About";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
import { Education, Experience } from "./Timeline";

/**
 * The page is pre-rendered with the content available at build time, then
 * refreshed from the API so edits saved in /admin show without a rebuild.
 */
export default function HomeClient({ initial }: { initial: SiteContent }) {
  const [content, setContent] = useState(initial);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchContent(ctrl.signal)
      .then(setContent)
      .catch(() => {
        /* keep the build-time content */
      });
    return () => ctrl.abort();
  }, []);

  const s = content.sections;
  const style = /^#[0-9a-f]{3,8}$/i.test(content.theme.accent)
    ? ({ "--accent": content.theme.accent } as CSSProperties)
    : undefined;

  return (
    <div style={style} className="flex flex-1 flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar content={content} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Hero content={content} />
        {s.about && <About content={content} />}
        {s.skills && content.skills.length > 0 && <Skills content={content} />}
        {s.experience && content.experience.length > 0 && <Experience content={content} />}
        {s.education && content.education.length > 0 && <Education content={content} />}
        {s.projects && content.projects.length > 0 && <Projects content={content} />}
        {s.contact && <Contact content={content} />}
      </main>
      <Footer content={content} />
    </div>
  );
}
