import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_NAME, SITE_ORIGIN } from '../config/site';

interface PageMeta {
  title: string;
  description?: string;
  /** Post-purchase and utility pages should not be indexed. */
  noindex?: boolean;
}

/** The head values a page asked for, as resolved for one URL. */
export interface ResolvedHead {
  title: string;
  description?: string;
  canonical: string;
  noindex: boolean;
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, nofollow';

/**
 * Set during the build-time prerender (see entry-server.tsx). Effects never
 * run in renderToString, so the hook records what the page wants here and the
 * prerender script writes it into the static <head>.
 */
let ssrHead: ResolvedHead | null = null;

export function resetSsrHead() {
  ssrHead = null;
}

export function getSsrHead() {
  return ssrHead;
}

function resolve({ title, description, noindex }: PageMeta, pathname: string): ResolvedHead {
  return {
    title: title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`,
    description,
    // Trailing slash only on the root, matching the URLs in sitemap.xml.
    canonical: `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`,
    noindex: Boolean(noindex),
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function readMeta(attr: 'name' | 'property', key: string) {
  return document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)?.content;
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Sets the document title, description, canonical URL and robots directive
 * for a route.
 *
 * Every page previously shared the one title baked into index.html, so the
 * browser tab, history and search results all read the same line no matter
 * which page the visitor was on. The canonical link is per route too: leaving
 * index.html's homepage canonical in place tells Google every page is a
 * duplicate of the homepage.
 */
export function usePageMeta(meta: PageMeta) {
  const { pathname } = useLocation();

  if (typeof document === 'undefined') {
    ssrHead = resolve(meta, pathname);
  }

  const { title, description, noindex } = meta;

  useEffect(() => {
    const head = resolve({ title, description, noindex }, pathname);
    const previousTitle = document.title;
    const previousDescription = readMeta('name', 'description');
    const previousOgDescription = readMeta('property', 'og:description');
    const previousRobots = readMeta('name', 'robots');

    document.title = head.title;

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }
    upsertMeta('property', 'og:title', head.title);
    upsertMeta('name', 'twitter:title', head.title);
    setCanonical(head.canonical);
    upsertMeta('property', 'og:url', head.canonical);
    upsertMeta('name', 'robots', noindex ? NOINDEX_ROBOTS : INDEX_ROBOTS);

    return () => {
      document.title = previousTitle;
      if (previousDescription) upsertMeta('name', 'description', previousDescription);
      if (previousOgDescription) upsertMeta('property', 'og:description', previousOgDescription);
      if (previousRobots) upsertMeta('name', 'robots', previousRobots);
    };
  }, [title, description, noindex, pathname]);
}
