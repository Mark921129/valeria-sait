import { portfolioChapters } from '../data/content';

export function portfolioChapterPath(slug) {
  return `/portfolio/${slug}`;
}

export const PORTFOLIO_INDEX = '/portfolio';
export const HOME = '/';

export function slugFromChapterId(id) {
  return id?.replace(/^portfolio-/, '') ?? '';
}

export function getChapterBySlug(slug) {
  return portfolioChapters.find((ch) => ch.slug === slug);
}

export function getChapterNeighbors(slug) {
  const i = portfolioChapters.findIndex((ch) => ch.slug === slug);
  if (i < 0) return { prev: null, next: null, index: -1 };
  return {
    prev: portfolioChapters[i - 1] ?? null,
    next: portfolioChapters[i + 1] ?? null,
    index: i,
  };
}