import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { FiArrowLeft, FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { ProjectCard } from '../../../components/projects/ProjectCard';
import { ProjectImageGallery } from '../../../components/projects/ProjectImageGallery';
import type { Project } from '../../../data/projects';
import {
  getProjectByLegacyId,
  getProjectBySlug,
  getProjects,
  getRelatedProjects,
} from '../../../lib/projects';
import { getGitHubLinkLabel, normalizeExternalUrl } from '../../../lib/urls';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().flatMap((project) => [
    { slug: project.slug },
    ...(project.legacyId ? [{ slug: project.legacyId }] : []),
  ]);
}

function resolveProject(identifier: string): Project | undefined {
  return getProjectBySlug(identifier) ?? getProjectByLegacyId(identifier);
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = resolveProject(slug);

  if (!project) return { title: 'Project not found | Merna Hallak' };

  const description = project.summary ?? project.overview ?? project.description;
  const coverImage = project.images?.[0];

  return {
    title: `${project.title} | Merna Hallak`,
    description,
    alternates: {
      canonical: `/project/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Merna Hallak`,
      description,
      url: `/project/${project.slug}`,
      type: 'article',
      images: coverImage
        ? [
            {
              url: coverImage.src,
              alt: coverImage.alt ?? `${project.title} project preview`,
            },
          ]
        : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    const legacyProject = getProjectByLegacyId(slug);
    if (legacyProject) permanentRedirect(`/project/${legacyProject.slug}`);
    notFound();
  }

  const coverImage = project.images?.[0];
  const overview = project.overview ?? project.description ?? project.summary;
  const overviewParagraphs = overview
    ?.split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const hasAdditionalProjectContext = Boolean(project.platform || project.language);
  const details = [
    hasAdditionalProjectContext && project.category
      ? { label: 'Category', value: project.category }
      : null,
    project.platform ? { label: 'Platform', value: project.platform } : null,
    project.language ? { label: 'Language', value: project.language } : null,
    project.role ? { label: 'Role', value: project.role } : null,
    project.location ? { label: 'Location', value: project.location } : null,
    project.status ? { label: 'Status', value: project.status } : null,
    project.year || project.date
      ? { label: project.year ? 'Year' : 'Date', value: project.year ?? project.date }
      : null,
  ].filter((detail): detail is { label: string; value: string } => Boolean(detail?.value));
  const relatedProjects = getRelatedProjects(project.slug);

  return (
    <>
      <section className="border-b border-line bg-surface pt-[68px]">
        <div className="section py-10 sm:py-14 lg:py-16">
          <Link
            href="/#projects"
            className="text-link inline-flex max-w-full items-center gap-2 py-2 text-left"
          >
            <FiArrowLeft aria-hidden="true" /> Back to projects
          </Link>

          <div className="mt-7 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
            <div className="min-w-0 max-w-2xl lg:pt-2">
              <p className="section-kicker">{project.category ?? 'Project case study'}</p>
              <h1 className="mt-3 break-words text-4xl font-bold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[3.25rem]">
                {project.title}
              </h1>
              {project.summary ? (
                <p className="mt-5 text-lg leading-8 text-muted">{project.summary}</p>
              ) : null}

              {project.tools?.length ? (
                <div className="mt-6">
                  <p className="text-sm font-bold text-muted">Tools &amp; stack</p>
                  <ul className="mt-3 flex min-w-0 flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <li key={tool} className="meta-pill max-w-full break-words">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-7 flex min-w-0 flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={normalizeExternalUrl(project.liveUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Live <FiArrowUpRight aria-hidden="true" />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    href={normalizeExternalUrl(project.githubUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <FiGithub aria-hidden="true" /> {getGitHubLinkLabel(project.githubUrl)}
                  </a>
                ) : null}
              </div>
            </div>

            {coverImage ? (
              <div className="min-w-0">
                <ProjectImageGallery images={project.images ?? []} projectTitle={project.title} />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:items-start lg:gap-14">
          <div className="min-w-0 max-w-3xl">
            {overviewParagraphs?.length ? (
              <section aria-labelledby="project-overview">
                <p className="section-kicker">Overview</p>
                <h2 id="project-overview" className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  About the project
                </h2>
                <div className="mt-5 max-w-[68ch] space-y-5 break-words text-[1.0625rem] leading-8 text-muted">
                  {overviewParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ) : null}

            {project.features?.length ? (
              <section
                className="mt-12 border-t border-line pt-10"
                aria-labelledby="project-features"
              >
                <p className="section-kicker">Features</p>
                <h2 id="project-features" className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  What it includes
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 rounded-xl border border-line bg-surface p-4 leading-7"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span className="min-w-0 break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {details.length > 0 || project.tools?.length ? (
            <aside className="h-fit min-w-0 rounded-2xl border border-line bg-elevated p-5 shadow-soft sm:p-6 lg:sticky lg:top-24">
              <h2 className="text-lg font-extrabold">Project details</h2>
              {details.length > 0 ? (
                <dl className="mt-5 space-y-4">
                  {details.map((detail) => (
                    <div
                      key={detail.label}
                      className="border-b border-line pb-4 last:border-0 last:pb-0"
                    >
                      <dt className="text-sm font-bold text-muted">{detail.label}</dt>
                      <dd className="mt-1 break-words font-extrabold">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {project.tools?.length ? (
                <div className={details.length > 0 ? 'mt-6 border-t border-line pt-6' : 'mt-5'}>
                  <h3 className="text-sm font-bold text-muted">Tools &amp; stack</h3>
                  <ul className="mt-3 flex min-w-0 flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <li key={tool} className="meta-pill max-w-full break-words">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          ) : null}
        </div>
      </section>

      {relatedProjects.length > 0 ? (
        <section className="border-t border-line bg-surface">
          <div className="section">
            <p className="section-kicker">More work</p>
            <h2 className="section-title mt-3">Related projects</h2>
            <div className="mt-8 grid min-w-0 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {relatedProjects.map((relatedProject) => (
                <ProjectCard key={relatedProject.slug} project={relatedProject} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
