import { describe, expect, it } from 'vitest';
import { projects } from '../data/projects';
import {
  getProjectByLegacyId,
  getProjectBySlug,
  getFeaturedProjects,
  getProjects,
  getRelatedProjects,
  isPublicProject,
} from './projects';
import { normalizeExternalUrl } from './urls';

describe('project catalog', () => {
  it('has unique, non-empty slugs and titles', () => {
    const catalog = getProjects();
    const slugs = catalog.map((project) => project.slug);

    expect(catalog.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);

    catalog.forEach((project) => {
      expect(project.slug.trim()).not.toBe('');
      expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(project.title.trim()).not.toBe('');
    });
  });

  it('validates optional URLs and image entries when present', () => {
    getProjects().forEach((project) => {
      [project.liveUrl, project.githubUrl]
        .filter((url): url is string => Boolean(url))
        .forEach((url) => expect(() => new URL(normalizeExternalUrl(url))).not.toThrow());

      project.images?.forEach((image) => {
        expect(image.src).toMatch(/^\/images\/projects\/[a-z0-9-]+\//);
        expect(image.src.trim()).not.toBe('');
      });
    });
  });

  it('resolves by slug and excludes the current project from related work', () => {
    const firstProject = getProjects()[0];
    expect(firstProject).toBeDefined();
    if (!firstProject) return;

    expect(getProjectBySlug(firstProject.slug)?.title).toBe(firstProject.title);
    expect(getProjectBySlug('not-a-project')).toBeUndefined();
    expect(
      getRelatedProjects(firstProject.slug).some((project) => project.slug === firstProject.slug),
    ).toBe(false);
  });

  it('keeps archived projects in data but excludes them from public discovery', () => {
    const archivedProjects = projects.filter((project) => project.archived);

    expect(archivedProjects.map((project) => project.slug)).toEqual([
      'dashstack',
      'edujar',
      'products',
    ]);
    expect(getProjects().map((project) => project.slug)).toEqual([
      'pixel-store',
      'codeflex',
      'dubai-group-store',
      'schs',
      'portfolio',
    ]);
    expect(getFeaturedProjects().map((project) => project.slug)).toEqual([
      'pixel-store',
      'codeflex',
      'dubai-group-store',
      'schs',
      'portfolio',
    ]);
    expect(getRelatedProjects('pixel-store').map((project) => project.slug)).toEqual([
      'codeflex',
      'dubai-group-store',
      'schs',
    ]);

    archivedProjects.forEach((project) => {
      expect(getProjects()).not.toContainEqual(project);
      expect(getProjectBySlug(project.slug)).toBeUndefined();
      expect(project.legacyId && getProjectByLegacyId(project.legacyId)).toBeUndefined();
    });
  });

  it('supports hiding a project without changing its id or order', () => {
    const pixelStore = projects.find((project) => project.slug === 'pixel-store');

    expect(pixelStore).toBeDefined();
    if (!pixelStore) return;

    expect(isPublicProject({ ...pixelStore, visible: false })).toBe(false);
    expect(pixelStore.order).toBe(1);
    expect(pixelStore.legacyId).toBeUndefined();
  });

  it('includes CodeFlex as the first public project with its complete gallery', () => {
    const codeflex = getProjectBySlug('codeflex');

    expect(codeflex).toMatchObject({
      title: 'CodeFlex',
      category: 'Full-Stack Computer Retail Platform',
      platform: 'Responsive Web Application',
      language: 'Arabic (RTL) / English (LTR)',
      githubUrl: 'https://github.com/mohammad3310033-eng/code-flex',
    });
    expect(codeflex?.liveUrl).toBeUndefined();
    expect(codeflex?.date).toBeUndefined();
    expect(codeflex?.images?.map((image) => image.src)).toEqual([
      '/images/projects/codeflex/codeflex-arabic-homepage.png',
      '/images/projects/codeflex/codeflex-product-catalog-filters.png',
      '/images/projects/codeflex/codeflex-product-details.png',
      '/images/projects/codeflex/codeflex-storefront-products.png',
    ]);
  });

  it('includes Pixel Store as the first public project with its complete gallery', () => {
    const pixelStore = getProjectBySlug('pixel-store');

    expect(pixelStore).toMatchObject({
      title: 'Pixel Store',
      category: 'Full-Stack Electronics Platform',
      platform: 'Responsive Web Application',
      language: 'Arabic (RTL) / English (LTR)',
      status: 'Completed',
    });
    expect(pixelStore?.liveUrl).toBeUndefined();
    expect(pixelStore?.githubUrl).toBeUndefined();
    expect(pixelStore?.date).toBeUndefined();
    expect(pixelStore?.images?.map((image) => image.src)).toEqual([
      '/images/projects/pixel-store/pixel-store-homepage.png',
      '/images/projects/pixel-store/pixel-store-product-catalog.png',
      '/images/projects/pixel-store/pixel-store-product-details.png',
      '/images/projects/pixel-store/pixel-store-services.png',
      '/images/projects/pixel-store/pixel-store-category.png',
    ]);
  });

  it('keeps Dubai Group Store as the second public project with its complete gallery', () => {
    const dubaiGroupStore = getProjectBySlug('dubai-group-store');

    expect(dubaiGroupStore).toMatchObject({
      title: 'Dubai Group Store',
      category: 'Laptop Storefront',
      platform: 'Responsive Web Application',
      language: 'Arabic (RTL)',
      liveUrl: 'https://www.dubai-group.net/',
    });
    expect(dubaiGroupStore?.githubUrl).toBeUndefined();
    expect(dubaiGroupStore?.date).toBeUndefined();
    expect(dubaiGroupStore?.images?.map((image) => image.src)).toEqual([
      '/images/projects/dubai-group-store/dubai-homepage.png',
      '/images/projects/dubai-group-store/dubai-product-details.png',
      '/images/projects/dubai-group-store/dubai-admin-product-editor.png',
      '/images/projects/dubai-group-store/dubai-admin-settings.png',
    ]);
  });

  it('keeps SCHS as the second public project with its complete gallery', () => {
    const schs = getProjectBySlug('schs');

    expect(schs).toMatchObject({
      title: 'SCHS',
      role: 'Full-Stack Developer & UI/UX Designer',
      liveUrl: 'https://schs-sy.com/',
    });
    expect(schs?.githubUrl).toBeUndefined();
    expect(schs?.date).toBeUndefined();
    expect(schs?.images?.map((image) => image.src)).toEqual([
      '/images/projects/schs/schs-homepage.jpg',
      '/images/projects/schs/schs-articles.png',
      '/images/projects/schs/schs-article-detail.png',
      '/images/projects/schs/schs-hearing-test.png',
      '/images/projects/schs/schs-contact.png',
      '/images/projects/schs/schs-admin-articles.png',
      '/images/projects/schs/schs-admin-editor.png',
    ]);
  });
});
