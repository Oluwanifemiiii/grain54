import { useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import ProgrammePage from './pages/ProgrammePage.jsx';
import LegalPage from './pages/LegalPage.jsx';
import { siteLinks } from './content/site.js';

/**
 * On navigation, go to the URL's #section if it has one, else to the top.
 * Jumps between pages are instant; moves within a page scroll smoothly.
 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(null);

  useLayoutEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    const behavior = samePage ? 'smooth' : 'instant';

    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) el.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path={siteLinks.programme} element={<ProgrammePage />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
