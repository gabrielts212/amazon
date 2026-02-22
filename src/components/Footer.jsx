import { Link } from "react-router-dom";

function TelegramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.83 3.39c-.2-.16-.47-.2-.71-.12L2.9 10.53c-.28.11-.47.37-.49.67-.02.3.13.58.39.72l4.74 2.6 2.1 6.38c.09.27.32.47.6.51.03 0 .06.01.09.01.25 0 .49-.12.63-.33l2.83-4.03 4.96 3.65c.18.13.4.2.62.2.1 0 .2-.01.3-.04.32-.1.56-.36.62-.69l3.13-17.2c.06-.32-.07-.64-.33-.85Zm-2.22 1.99-2.72 14.92-4.66-3.43a.86.86 0 0 0-1.21.22l-1.43 2.04-.98-2.98 9.57-8.65c.27-.24.3-.66.06-.93a.68.68 0 0 0-.94-.06l-11.05 7.6-2.68-1.47 16.04-6.26Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mt-10 w-full bg-white px-4 py-10 text-sm text-neutral-600 ring-1 ring-black/5 dark:bg-neutral-900 dark:text-neutral-300 dark:ring-white/10 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="text-base font-semibold text-neutral-700 dark:text-neutral-100">
          Siga nas redes sociais:
        </p>

        <a
          href="https://t.me/PromoAmazonGabrielBR"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-white hover:bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          aria-label="Abrir Telegram"
          title="Telegram"
        >
          <TelegramIcon className="h-7 w-7" />
        </a>

        <div className="mt-8 space-y-1 text-neutral-600 dark:text-neutral-300">
          <p>
            <span className="font-semibold text-neutral-700 dark:text-neutral-100">
              CNPJ:
            </span>{" "}
            53.050.581/0001-32
          </p>
          <p>
            <span className="font-semibold text-neutral-700 dark:text-neutral-100">
              E-mail:
            </span>{" "}
            <a
              href="mailto:gabrielts2122@gmail.com"
              className="break-all hover:text-neutral-900 hover:underline dark:hover:text-white"
            >
              gabrielts2122@gmail.com
            </a>
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 text-neutral-500 dark:text-neutral-400 sm:flex-row sm:gap-4">
          <Link
            to="/termos-de-servico"
            className="hover:text-neutral-900 hover:underline dark:hover:text-white"
          >
            Termos de Serviço
          </Link>
          <span aria-hidden="true" className="hidden sm:inline">
            |
          </span>
          <Link
            to="/politica-de-privacidade"
            className="hover:text-neutral-900 hover:underline dark:hover:text-white"
          >
            Política de Privacidade
          </Link>
        </div>

        <p className="mt-8 text-neutral-600 dark:text-neutral-300">
          Como Associado da Amazon, recebo comissão por compras qualificadas.
        </p>
        <p className="mt-2 text-neutral-500 dark:text-neutral-400">
          Amazon e o logotipo da Amazon são marcas registradas da Amazon.com,
          Inc. ou de suas afiliadas. Este site não é patrocinado, endossado ou
          administrado pela Amazon.
        </p>
      </div>
    </footer>
  );
}
