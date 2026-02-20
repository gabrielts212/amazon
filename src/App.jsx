import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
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

export default function App() {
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
