const navItems = [
  { label: "PROMOÇÕES", href: "/#promocoes" },
  { label: "SOBRE", href: "/#sobre" },
  { label: "CONTATO", href: "/#contato" },
];

export default function Header() {
  return (
    <header className="bg-blue-600">
      <div className="flex w-full items-center gap-6 px-6 py-4">
        <a
          href="/#promocoes"
          className="shrink-0 text-lg font-extrabold tracking-wide text-white hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600"
        >
          Amazon Promoções
        </a>

        <nav className="hidden flex-1 items-center justify-center gap-8 text-xs font-semibold tracking-wide md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/90 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
