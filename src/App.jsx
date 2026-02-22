import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CouponsPage from "./pages/CouponsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    const id = location.hash.replace("#", "");
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    });
  }, [location.pathname, location.hash]);

  return null;
}

function Shell({ children }) {
  return (
    <div className="min-h-dvh w-full bg-blue-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

function AppBootLoader() {
  return (
    <div className="min-h-dvh w-full bg-blue-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="flex min-h-dvh items-center justify-center">
        <span className="loading loading-infinity loading-lg text-blue-600 dark:text-blue-400" />
      </div>
    </div>
  );
}

export default function App() {
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const startedAt = performance.now();
    let timeoutId;

    const rafId = requestAnimationFrame(() => {
      const elapsed = performance.now() - startedAt;
      const minDurationMs = 350;
      const remaining = Math.max(0, minDurationMs - elapsed);
      timeoutId = window.setTimeout(() => setIsBooting(false), remaining);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  if (isBooting) return <AppBootLoader />;

  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route
          path="/"
          element={
            <Shell>
              <HomePage />
            </Shell>
          }
        />
        <Route
          path="/sobre"
          element={
            <Shell>
              <AboutPage />
            </Shell>
          }
        />
        <Route
          path="/cupons"
          element={
            <Shell>
              <CouponsPage />
            </Shell>
          }
        />
        <Route
          path="/politica-de-privacidade"
          element={
            <Shell>
              <PrivacyPolicyPage />
            </Shell>
          }
        />
        <Route
          path="/termos-de-servico"
          element={
            <Shell>
              <TermsOfServicePage />
            </Shell>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
