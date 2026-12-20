import { ArrowUp } from "lucide-react";
import SocialLink from "../ui/SocialLink.jsx";
import { socialLinks } from "../../data/socialLinks.js";
import { siteConfig } from "../../data/siteConfig.js";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border overflow-hidden">
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]"
        aria-hidden="true"
      />
      <div className="relative max-w-wide mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-sm">
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-display font-semibold text-ink text-lg hover:text-accent transition-colors duration-200"
            >
              <span className="text-accent font-mono">&gt;_</span>
              {siteConfig.name}
            </a>
            <p className="mt-2 text-sm text-muted">
              {siteConfig.role} &middot; {siteConfig.location}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <p className="font-mono text-xs text-muted">{"// connect"}</p>
            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((link) => (
                <SocialLink key={link.id} link={link} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted font-mono">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>

          <a
            href="#home"
            data-cursor-hover
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
