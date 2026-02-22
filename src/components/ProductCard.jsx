import { useState } from "react";

function AmazonBadge() {
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-white shadow dark:bg-neutral-950">
        <span className="text-2xl font-black text-neutral-900 dark:text-neutral-100">
          a
        </span>
      </div>
    </div>
  );
}

export default function ProductCard({ product }) {
  const [hideImage, setHideImage] = useState(false);
  const compact = Boolean(product?.__compact);

  return (
    <article className="relative overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
      <div
        className={
          "relative bg-white dark:bg-neutral-900 " + (compact ? "p-4" : "p-6")
        }
      >
        {product.discountBadge ? (
          <div className="absolute right-3 top-3 rounded-md bg-blue-700 px-2 py-1 text-xs font-bold text-white">
            {product.discountBadge}
          </div>
        ) : null}

        {product.image && !hideImage ? (
          <div className={"flex justify-center " + (compact ? "py-4" : "py-6")}>
            <img
              src={product.image}
              alt={product.title}
              className={
                "max-w-full object-contain " +
                (compact ? "h-24 w-48" : "h-28 w-56")
              }
              loading="lazy"
              onError={() => setHideImage(true)}
            />
          </div>
        ) : (
          <div className={compact ? "py-4" : "py-6"} />
        )}

        <AmazonBadge />
      </div>

      <div className={compact ? "px-4 pb-4" : "px-6 pb-5"}>
        <p className="text-sm text-neutral-400">{product.postedText}</p>
        <h3
          className={
            "mt-4 line-clamp-3 font-medium text-neutral-700 dark:text-neutral-100 " +
            (compact ? "min-h-[3.25rem] text-sm" : "min-h-[3.75rem] text-base")
          }
        >
          {product.title}
        </h3>

        {product.description ? (
          <p className="mt-2 line-clamp-2 text-sm text-neutral-500 dark:text-neutral-300">
            {product.description}
          </p>
        ) : null}

        <div
          className={
            "flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-3 " +
            (compact ? "mt-6" : "mt-8")
          }
        >
          <div className="flex-1">
            {product.oldPrice ? (
              <div className="text-sm text-neutral-400 line-through">
                {product.oldPrice}
              </div>
            ) : null}
            {product.price ? (
              <div
                className={
                  "font-extrabold text-pink-500 dark:text-pink-400 " +
                  (compact ? "text-xl" : "text-2xl")
                }
              >
                {product.price}
              </div>
            ) : null}
          </div>

          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noreferrer"
            className={
              "inline-flex w-full items-center justify-center rounded-md bg-pink-500 text-sm font-semibold text-white hover:bg-pink-600 sm:w-auto " +
              (compact ? "px-3 py-2" : "px-4 py-2")
            }
          >
            Comprar na Amazon
          </a>
        </div>
      </div>
    </article>
  );
}
