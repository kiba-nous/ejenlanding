/**
 * Build-time render entry, used only by scripts/prerender.mjs.
 *
 * Renders a route to static HTML so search engines and AI crawlers that
 * don't run JavaScript still see the real page. In the browser, main.tsx
 * mounts the app fresh over this markup.
 */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AppRoutes } from './App';
import { getSsrHead, resetSsrHead } from './hooks/usePageMeta';

export function render(url: string) {
  resetSsrHead();
  const html = renderToString(
    <LanguageProvider>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </LanguageProvider>
  );
  return { html, head: getSsrHead() };
}
