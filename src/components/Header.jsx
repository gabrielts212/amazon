import { useEffect, useLayoutEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faEye,
  faEyeSlash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import netLogo from "../assets/esse.png";

const navItems = [
  { label: "PROMOÇÕES", href: "/#promocoes" },
  { label: "CUPONS", href: "/cupons" },
  { label: "SOBRE", href: "/sobre" },
  { label: "CONTATO", href: "/#contato" },
];

const THEME_STORAGE_KEY = "amazon-front-theme";

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeTheme(value) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, value);
  } catch {
    // ignore
  }
}

function setDarkClass(enabled) {
  document.documentElement.classList.toggle("dark", enabled);
  document.body.classList.toggle("dark", enabled);
  document.getElementById("root")?.classList.toggle("dark", enabled);
}

function isDarkClassEnabled() {
  return document.documentElement.classList.contains("dark");
}

function getInitialThemeIsDark() {
  const stored = readStoredTheme();
  if (stored === "dark") return true;
  if (stored === "light") return false;

  try {
    return (
      window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ??
      isDarkClassEnabled()
    );
  } catch {
    return isDarkClassEnabled();
  }
}

export default function Header() {
  const [isDark, setIsDark] = useState(() => getInitialThemeIsDark());
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useLayoutEffect(() => {
    setDarkClass(isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    storeTheme(isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    if (!isSidebarOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event) {
      if (event.key === "Escape") setIsSidebarOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSidebarOpen]);

  function toggleTheme() {
    setIsDark((prev) => !prev);
  }

  return (
    <header className="sticky top-0 z-50 bg-blue-600 dark:bg-neutral-900">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-4 sm:px-6">
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={isSidebarOpen}
          className="inline-flex items-center justify-center text-white/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600 dark:focus-visible:ring-offset-neutral-900 md:hidden"
        >
          <FontAwesomeIcon icon={faBars} className="h-5 w-5" />
        </button>

        <a
          href="/#promocoes"
          className="min-w-0 inline-flex items-center gap-3 text-sm font-extrabold tracking-wide text-white hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600 dark:focus-visible:ring-offset-neutral-900 sm:text-lg"
        >
          <img
            src={netLogo}
            alt=""
            aria-hidden="true"
            className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
            loading="eager"
            decoding="async"
          />
          <span className="max-w-[12rem] truncate leading-none sm:max-w-none">
            Amazon Promoções
          </span>
        </a>

        <div className="flex-1 md:hidden" />

        <nav className="hidden flex-1 items-center justify-center gap-8 text-xs font-semibold tracking-wide md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/90 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600 dark:focus-visible:ring-offset-neutral-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto inline-flex items-center gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            title={isDark ? "Modo claro" : "Modo escuro"}
            className={
              "inline-flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-transparent leading-none text-white/90 hover:text-white appearance-none shadow-none focus:outline-none focus-visible:outline-none" +
              (isDark ? " text-white" : "")
            }
          >
            <span className="relative block h-5 w-5">
              <FontAwesomeIcon
                icon={faEye}
                className={
                  "absolute inset-0 h-5 w-5 transition-all duration-200 ease-out" +
                  (isDark ? " scale-75 opacity-0" : " scale-100 opacity-100")
                }
              />
              <FontAwesomeIcon
                icon={faEyeSlash}
                className={
                  "absolute inset-0 h-5 w-5 transition-all duration-200 ease-out" +
                  (isDark ? " scale-100 opacity-100" : " scale-75 opacity-0")
                }
              />
            </span>
          </button>
        </div>
      </div>

      {isSidebarOpen ? (
        <div
          className="fixed inset-0 z-50 bg-black/40 md:hidden"
          role="presentation"
          onClick={() => setIsSidebarOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="h-full w-72 max-w-[85vw] bg-blue-600 p-6 text-white dark:bg-neutral-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-extrabold tracking-wide">Menu</span>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex items-center justify-center text-white/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600 dark:focus-visible:ring-offset-neutral-900"
              >
                <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 text-sm font-semibold tracking-wide">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-white/90 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
