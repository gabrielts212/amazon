import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import netLogo from "../assets/esse.png";

const navItems = [
  { label: "PROMOÇÕES", href: "/#promocoes" },
  { label: "SOBRE", href: "/#sobre" },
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
}

function isDarkClassEnabled() {
  return document.documentElement.classList.contains("dark");
}

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = readStoredTheme();
    const shouldEnable =
      stored === "dark"
        ? true
        : stored === "light"
          ? false
          : isDarkClassEnabled();
    setDarkClass(shouldEnable);
    setIsDark(shouldEnable);
  }, []);

  function toggleTheme() {
    setIsDark((prev) => {
      const next = !prev;
      setDarkClass(next);
      storeTheme(next ? "dark" : "light");
      return next;
    });
  }

  return (
    <header className="bg-blue-600 dark:bg-neutral-900">
      <div className="flex w-full items-center gap-6 px-6 py-4">
        <a
          href="/#promocoes"
          className="shrink-0 inline-flex items-center gap-4 text-lg font-extrabold tracking-wide text-white hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600 dark:focus-visible:ring-offset-neutral-900"
        >
          <img
            src={netLogo}
            alt=""
            aria-hidden="true"
            className="h-10 w-10 shrink-0 object-contain"
            loading="eager"
            decoding="async"
          />
          <span className="leading-none">Amazon Promoções</span>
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

        <button
          type="button"
          onClick={toggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
          title={isDark ? "Modo claro" : "Modo escuro"}
          className={
            "inline-flex h-5 w-5 items-center justify-center border-0 bg-transparent p-0 leading-none text-white/90 hover:text-white rounded-none appearance-none shadow-none focus:outline-none focus-visible:outline-none" +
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
    </header>
  );
}
