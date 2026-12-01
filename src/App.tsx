import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { StoreProvider } from './context/StoreContext';
import { prefersReducedMotion } from './hooks/useGsapAnimations';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

gsap.registerPlugin(ScrollTrigger);

function ScrollAndTransitionManager({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    ScrollTrigger.refresh();

    if (!prefersReducedMotion() && wrapperRef.current) {
      const ctx = gsap.context(() => {
        gsap.from(wrapperRef.current, {
          opacity: 0.88,
          y: 6,
          duration: 0.32,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => ctx.revert();
    }
  }, [pathname, hash]);

  return <div ref={wrapperRef}>{children}</div>;
}

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Layout>
          <ScrollAndTransitionManager>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/policies" element={<PoliciesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ScrollAndTransitionManager>
        </Layout>
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
