import { useState } from "react";
import ProductCard from "../components/ProductCard";
import fallbackProducts from "../data/products.json";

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

export default function HomePage() {
  const [products, setProducts] = useState(fallbackProducts);

  return (
    <main className="w-full px-6 py-10">
      <section id="promocoes">
        <h1 className="text-2xl font-extrabold text-neutral-700 dark:text-neutral-100">
          Promoções do dia
        </h1>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section
        id="sobre"
        className="mt-12 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
      >
        <h2 className="text-xl font-extrabold text-neutral-800 dark:text-neutral-100">
          Sobre
        </h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          Este site é administrado por Gabriel (pessoa responsável pelo conteúdo
          e pelas recomendações).
        </p>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          O objetivo é reunir e divulgar promoções e oportunidades de compra,
          sempre de forma simples e direta.
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
          <li>
            Eu recomendo produtos e ofertas com base em pesquisa de preço e
            utilidade.
          </li>
          <li>
            Transparência: alguns links podem ser de afiliado (posso receber
            comissão por compras qualificadas).
          </li>
          <li>
            Os preços e a disponibilidade podem mudar a qualquer momento na
            loja.
          </li>
        </ul>
      </section>

      <section
        id="contato"
        className="mt-12 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
      >
        <h2 className="text-xl font-extrabold text-neutral-800 dark:text-neutral-100">
          Contato
        </h2>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          Para dúvidas e solicitações, fale comigo pelo Telegram ou por e-mail.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://t.me/PromoAmazonGabrielBR"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <TelegramIcon className="h-5 w-5" />
            Telegram
          </a>
          <a
            href="mailto:gabrielts2122@gmail.com"
            className="inline-flex items-center justify-center rounded-md bg-white px-4 py-3 text-sm font-semibold text-blue-700 ring-1 ring-blue-200 hover:bg-blue-50 dark:bg-neutral-950 dark:text-blue-300 dark:ring-white/10 dark:hover:bg-neutral-900"
          >
            gabrielts2122@gmail.com
          </a>
        </div>

        {/* <p className="mt-5 text-sm text-neutral-600">
          <span className="font-semibold text-neutral-700">CNPJ:</span>{" "}
          53.050.581/0001-32
        </p> */}
      </section>
    </main>
  );
}
