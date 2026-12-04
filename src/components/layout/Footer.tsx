import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { site } from '../../data/site';

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  instagram: FaInstagram,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface text-ink">
      <div className="mx-auto w-full min-w-0 max-w-[1600px] px-5 py-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="grid min-w-0 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="min-w-0">
            <p className="text-xl font-extrabold tracking-tight">Merna Hallak</p>
            <p className="mt-1 max-w-lg text-muted">
              Next.js / React.js Frontend Developer with hands-on full-stack experience.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={`mailto:${site.contact.email}`} className="text-link">
                Email
              </a>
              <span aria-hidden="true" className="text-line">
                /
              </span>
              <a
                href="/resume/Merna-Resume-2026.pdf"
                download="Merna-Hallak-Resume.pdf"
                className="text-link"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-nowrap items-center gap-2">
              {site.socialLinks.map((link) => {
                const Icon = socialIcons[link.kind];
                return (
                  <a
                    key={link.kind}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    aria-label={link.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
          © {new Date().getFullYear()} Merna Hallak. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
