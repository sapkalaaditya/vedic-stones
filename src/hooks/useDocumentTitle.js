import { useEffect } from 'react';

/**
 * Custom hook to dynamically manage document SEO title.
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    const originalTitle = document.title;
    if (title) {
      document.title = title.includes('Vedic Stones')
        ? title
        : `${title} | Vedic Stones`;
    }
    return () => {
      document.title = originalTitle;
    };
  }, [title]);
}
