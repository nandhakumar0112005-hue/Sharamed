import { useEffect } from 'react';

/**
 * Dynamically updates document title and SEO meta tags based on the active section or inspected product.
 */
export function useSeo({ title, description, activeSection }) {
  useEffect(() => {
    if (title) {
      document.title = title;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (ogTitle) ogTitle.setAttribute('content', title);
      if (twTitle) twTitle.setAttribute('content', title);
    }
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      const ogDesc = document.querySelector('meta[property="og:description"]');
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (metaDesc) metaDesc.setAttribute('content', description);
      if (ogDesc) ogDesc.setAttribute('content', description);
      if (twDesc) twDesc.setAttribute('content', description);
    }
    if (activeSection) {
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', `https://sharamed.com/${activeSection === 'home' ? '' : `#${activeSection}`}`);
      }
    }
  }, [title, description, activeSection]);
}
