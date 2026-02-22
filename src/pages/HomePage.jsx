import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Carousel } from "@material-tailwind/react";
import ProductCard from "../components/ProductCard";
import fallbackProducts from "../data/products.json";

const mockCategories = [
  { label: "BELEZA E CUIDADOS PESSOAIS", icon: "💄" },
  { label: "ALIMENTOS E BEBIDAS", icon: "🛒" },
  { label: "CASA, JARDIM E LIMPEZA", icon: "🛋️" },
  { label: "ROUPAS, CALÇADOS E ACESSÓRIOS", icon: "👟" },
  { label: "BEBÊS", icon: "🍼" },
  { label: "ESPORTES, AVENTURA E LAZER", icon: "🎾" },
  { label: "CELULARES E COMUNICAÇÃO", icon: "📱" },
  { label: "COZINHA", icon: "🍳" },
  { label: "ELETRÔNICOS, TV E ÁUDIO", icon: "📺" },
  { label: "PAPELARIA E ESCRITÓRIO", icon: "📚" },
];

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
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [itemsPerSlide, setItemsPerSlide] = useState(4);

  useEffect(() => {
    setIsLoading(true);
    const id = window.setTimeout(() => {
      setProducts(fallbackProducts);
      setIsLoading(false);
    }, 400);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    function computeItemsPerSlide() {
      const width = window.innerWidth;
      if (width < 640) return 1;
      if (width < 1024) return 2;
      if (width < 1280) return 3;
      return 4;
    }

    function onResize() {
      setItemsPerSlide(computeItemsPerSlide());
    }

    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const carouselSlides = useMemo(() => {
    const compactProducts = products.map((p) => ({ ...p, __compact: true }));

    const minCarouselItems = 32;
    const repeatedProducts = [];
    if (compactProducts.length > 0) {
      let repeatIndex = 0;
      while (repeatedProducts.length < minCarouselItems) {
        repeatedProducts.push(
          ...compactProducts.map((p) => ({
            ...p,
            __carouselKey: `${p.id ?? "p"}-${repeatIndex}`,
          })),
        );
        repeatIndex += 1;
      }
    }

    const carouselItems =
      repeatedProducts.length > 0 ? repeatedProducts : compactProducts;
    const slides = [];
    for (let i = 0; i < carouselItems.length; i += itemsPerSlide) {
      slides.push(carouselItems.slice(i, i + itemsPerSlide));
    }
    return slides;
  }, [products, itemsPerSlide]);

  const couponsCount = 3;

  return (
    <main className="w-full px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl">
        {isLoading ? (
          <div className="flex min-h-[60dvh] items-center justify-center">
            <span className="loading loading-infinity loading-xl text-blue-600 dark:text-blue-400" />
          </div>
        ) : (
          <>
            <section aria-label="Cupons das melhores lojas" className="mb-6">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-sm font-extrabold text-neutral-800 dark:text-neutral-100">
                  Cupons das melhores lojas
                </h2>
                <Link
                  to="/cupons"
                  className="text-xs font-semibold text-neutral-600 hover:underline dark:text-neutral-300"
                >
                  Ver todos
                </Link>
              </div>

              <div className="mt-4">
                <div className="inline-flex w-full max-w-[14rem] items-center gap-3 rounded-xl bg-white p-3 text-left shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow ring-1 ring-black/5 dark:bg-neutral-950 dark:ring-white/10">
                    <span className="text-xl font-black text-neutral-900 dark:text-neutral-100">
                      a
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-extrabold text-neutral-800 dark:text-neutral-100">
                      Amazon
                    </span>
                    <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                      ({couponsCount} Cupons)
                    </span>
                  </span>
                </div>
              </div>
            </section>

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

            <section aria-label="Categorias" className="mt-12">
              <h2 className="text-center text-sm font-extrabold tracking-wide text-neutral-800 dark:text-neutral-100">
                Top Categorias de Cupons &amp; Promoções
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-10">
                {mockCategories.map((cat) => (
                  <button
                    key={cat.label}
                    type="button"
                    className="group flex flex-col items-center gap-3 focus-visible:outline-none"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-2xl shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
                      <span aria-hidden="true">{cat.icon}</span>
                    </span>
                    <span className="text-center text-[10px] font-extrabold leading-tight tracking-wide text-neutral-800 dark:text-neutral-100">
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section aria-label="Carrossel" className="mt-12">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-sm font-extrabold tracking-wide text-neutral-800 dark:text-neutral-100">
                  Promoções do dia na Amazon
                </h2>
                <Link
                  to="/cupons"
                  className="text-xs font-semibold text-neutral-600 hover:underline dark:text-neutral-300"
                >
                  Ver todos
                </Link>
              </div>

              <div className="relative mt-6">
                <Carousel
                  className="rounded-xl"
                  loop
                  autoplay
                  autoplayDelay={4500}
                  transition={{ type: "tween", duration: 0.8 }}
                  navigation={({ setActiveIndex, activeIndex, length }) => (
                    <div className="absolute bottom-2 left-2/4 z-50 flex -translate-x-2/4 gap-2 sm:bottom-3">
                      {new Array(length).fill("").map((_, i) => (
                        <span
                          key={i}
                          onClick={() => setActiveIndex(i)}
                          className={
                            "block h-2 w-2 cursor-pointer rounded-full transition-colors content-[''] sm:h-3 sm:w-3 " +
                            (activeIndex === i
                              ? "bg-neutral-800 dark:bg-white"
                              : "bg-neutral-400 dark:bg-white/50")
                          }
                        />
                      ))}
                    </div>
                  )}
                >
                  {carouselSlides.map((slide, slideIndex) => (
                    <div
                      key={slideIndex}
                      className="px-3 pb-9 sm:px-6 sm:pb-10 lg:px-10"
                    >
                      <div
                        className={
                          "grid gap-4 " +
                          (itemsPerSlide === 1
                            ? "grid-cols-1"
                            : itemsPerSlide === 2
                              ? "grid-cols-2"
                              : itemsPerSlide === 3
                                ? "grid-cols-3"
                                : "grid-cols-4")
                        }
                      >
                        {slide.map((product) => (
                          <ProductCard
                            key={product.__carouselKey ?? product.id}
                            product={product}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </Carousel>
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
                Este site é administrado por Gabriel (pessoa responsável pelo
                conteúdo e pelas recomendações).
              </p>
              <p className="mt-3 text-neutral-700 dark:text-neutral-300">
                O objetivo é reunir e divulgar promoções e oportunidades de
                compra, sempre de forma simples e direta.
              </p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
                <li>
                  Eu recomendo produtos e ofertas com base em pesquisa de preço
                  e utilidade.
                </li>
                <li>
                  Transparência: alguns links podem ser de afiliado (posso
                  receber comissão por compras qualificadas).
                </li>
                <li>
                  Os preços e a disponibilidade podem mudar a qualquer momento
                  na loja.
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
                Para dúvidas e solicitações, fale comigo pelo Telegram ou por
                e-mail.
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
                  className="inline-flex w-full items-center justify-center break-all whitespace-normal rounded-md bg-white px-4 py-3 text-sm font-semibold text-blue-700 ring-1 ring-blue-200 hover:bg-blue-50 dark:bg-neutral-950 dark:text-blue-300 dark:ring-white/10 dark:hover:bg-neutral-900 sm:w-auto"
                >
                  gabrielts2122@gmail.com
                </a>
              </div>

              {/* <p className="mt-5 text-sm text-neutral-600">
                <span className="font-semibold text-neutral-700">CNPJ:</span>{" "}
                53.050.581/0001-32
              </p> */}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
