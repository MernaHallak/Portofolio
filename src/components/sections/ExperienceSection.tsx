import { site } from '../../data/site';

export function ExperienceSection() {
  return (
    <section id="education" className="border-y border-line bg-surface">
      <div className="section">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="min-w-0 self-start lg:sticky lg:top-28">
            <p className="section-kicker">Experience &amp; education</p>
            <h2 className="section-title mt-3">Professional growth, built through practice</h2>
            <p className="section-subtitle mt-5 max-w-xl">
              Frontend-focused delivery supported by hands-on full-stack Next.js work and an
              engineering foundation.
            </p>
            <p className="mt-7 max-w-xl border-l-2 border-accent pl-4 leading-7 text-muted">
              {site.experience.values}
            </p>
          </div>

          <ol className="relative min-w-0 border-l border-strongLine">
            {site.experience.items.map((item, index) => (
              <li
                key={`${item.title}-${item.organization}`}
                className={`relative ml-6 ${
                  index < site.experience.items.length - 1 ? 'pb-10' : ''
                }`}
              >
                <span
                  className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-4 border-surface ${
                    index === 0 ? 'bg-accentStrong' : 'bg-strongLine'
                  }`}
                  aria-hidden="true"
                />
                <article
                  className={
                    index === 0
                      ? 'rounded-2xl border border-line bg-elevated p-6 shadow-soft'
                      : 'px-1 py-1'
                  }
                >
                  {'link' in item && item.link ? (
                    <>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="min-w-0 break-words text-xl font-extrabold leading-snug sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="text-sm font-bold text-muted">{item.period}</p>
                      </div>
                      <p className="mt-2 text-sm font-medium text-muted">{item.organization}</p>
                      <p className="mt-1 text-sm text-muted">
                        Most freelance projects delivered with{' '}
                        <a
                          href={item.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-link"
                        >
                          {item.link.label}
                        </a>
                      </p>
                    </>
                  ) : (
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-bold uppercase tracking-[0.1em] text-accent">
                          {item.organization}
                        </p>
                        <h3 className="mt-1 break-words text-xl font-extrabold leading-snug sm:text-2xl">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm font-bold text-muted">{item.period}</p>
                    </div>
                  )}
                  <ul className="mt-4 space-y-2.5 text-muted">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 leading-7">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="min-w-0 break-words">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
