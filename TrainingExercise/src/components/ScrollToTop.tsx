import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Ripristina lo scroll in alto a ogni navigazione tra pagine. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
