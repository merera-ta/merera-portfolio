import { ArrowUp } from "lucide-react";
import SocialLink from "../ui/SocialLink.jsx";
import { socialLinks } from "../../data/socialLinks.js";
import { siteConfig } from "../../data/siteConfig.js";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[32rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="max-w-wide mx-auto px-6" aria-hidden="true">
        <div className="section-divider" />
      </div>

      <div className="relative max-w-wide mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-xs text-muted font-mono">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {socialLinks.map((link) => (
            <SocialLink key={link.id} link={link} className="h-9 w-9 rounded-lg" />
          ))}
        </div>

        <a
          href="#home"
          data-cursor-hover
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          Back to top
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
