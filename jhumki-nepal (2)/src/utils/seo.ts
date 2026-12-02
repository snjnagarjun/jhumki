import { useEffect } from 'react';

interface PageSEOConfig {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article' | 'product';
  jsonLd?: Record<string, unknown> | null;
}

function upsertMeta(attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Dynamically updates document title, meta description, OpenGraph/Twitter tags,
 * canonical URL, and structured JSON-LD for each store view.
 */
export function usePageSEO({
  title,
  description,
  path,
  ogType = 'website',
  jsonLd = null,
}: PageSEOConfig): void {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const canonicalUrl = `${window.location.origin}${path}`;
    upsertMeta('property', 'og:url', canonicalUrl);

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    const scriptId = 'jhumki-page-ld';
    const existingScript = document.getElementById(scriptId);
    if (jsonLd) {
      let script = existingScript as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, ogType, jsonLd]);
}
