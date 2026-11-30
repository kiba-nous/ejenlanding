/**
 * Renders schema.org structured data inline.
 *
 * Rendered as part of the page (not injected from an effect) so the
 * build-time prerender writes it into the static HTML, where crawlers that
 * don't run JavaScript, including most AI search bots, can read it.
 */
export function JsonLd({ data }: { data: object }) {
  // Escape "<" so a value containing "</script>" can't close the tag early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
