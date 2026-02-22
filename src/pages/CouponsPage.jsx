import { useMemo, useState } from "react";

export default function CouponsPage() {
  const [couponsTab, setCouponsTab] = useState("recentes");

  const coupons = useMemo(
    () => [
      {
        id: "amz-1",
        store: "Amazon",
        title: "Cupom Amazon",
        highlight: "Aproveite agora o cupom",
        description: "Aproveite já: use este cupom e comece a economizar!",
        code: "TO",
        timeAgo: "há 14h",
        isFeatured: true,
      },
      {
        id: "amz-2",
        store: "Amazon",
        title: "Cupom Amazon",
        highlight: "Aproveite agora o cupom",
        description: "Aproveite já: use este cupom e comece a economizar!",
        code: "15",
        timeAgo: "há 18h",
        isFeatured: false,
      },
      {
        id: "amz-3",
        store: "Amazon",
        title: "Cupom Amazon",
        highlight: "Aproveite agora o cupom",
        description: "Aproveite já: use este cupom e comece a economizar!",
        code: "PP",
        timeAgo: "há 1 dia",
        isFeatured: false,
      },
    ],
    [],
  );

  const visibleCoupons = useMemo(() => {
    if (couponsTab === "destaques") return coupons.filter((c) => c.isFeatured);
    return coupons;
  }, [coupons, couponsTab]);

  return (
    <main className="w-full px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <section aria-label="Cupons" className="mb-12">
          <div className="rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-900/40 sm:p-6">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h1 className="text-sm font-extrabold text-neutral-800 dark:text-neutral-100">
                Cupons das melhores lojas
              </h1>
            </div>

            <div className="grid gap-6 lg:grid-cols-[18rem,1fr]">
              <div>
                <p className="text-xs font-bold text-neutral-700 dark:text-neutral-200">
                  Filtrar por loja
                </p>

                <button
                  type="button"
                  className="mt-3 inline-flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left shadow-sm ring-1 ring-black/5 dark:bg-neutral-950 dark:ring-white/10"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
                    <span className="text-xl font-black text-neutral-900 dark:text-neutral-100">
                      a
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-extrabold text-neutral-800 dark:text-neutral-100">
                      Amazon
                    </span>
                    <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                      ({coupons.length} Cupons)
                    </span>
                  </span>
                </button>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCouponsTab("recentes")}
                    className={
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition " +
                      (couponsTab === "recentes"
                        ? "bg-white text-pink-500 shadow-sm ring-1 ring-black/5 dark:bg-neutral-950 dark:ring-white/10"
                        : "text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white")
                    }
                  >
                    Recentes ({coupons.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCouponsTab("destaques")}
                    className={
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition " +
                      (couponsTab === "destaques"
                        ? "bg-white text-neutral-900 shadow-sm ring-1 ring-black/5 dark:bg-neutral-950 dark:text-neutral-100 dark:ring-white/10"
                        : "text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white")
                    }
                  >
                    Destaques
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {visibleCoupons.map((coupon) => (
                  <article
                    key={coupon.id}
                    className="relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-950 dark:ring-white/10"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-100 dark:bg-neutral-900/40"
                    />

                    <div className="grid gap-4 p-4 sm:grid-cols-[7rem,1fr,auto] sm:items-center sm:gap-6 sm:p-6">
                      <div className="flex flex-col items-center gap-2">
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-white shadow ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
                          <span className="text-2xl font-black text-neutral-900 dark:text-neutral-100">
                            a
                          </span>
                        </span>
                        <span className="text-center text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                          Cupom Amazon
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-extrabold text-neutral-900 dark:text-neutral-100">
                              {coupon.title}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-xs text-neutral-600 dark:text-neutral-300">
                              {coupon.description}
                            </p>
                          </div>
                          <span className="shrink-0 text-[11px] text-neutral-500 dark:text-neutral-400">
                            {coupon.timeAgo}
                          </span>
                        </div>

                        <p className="mt-4 text-base font-extrabold text-pink-500 dark:text-pink-400 sm:text-lg">
                          {coupon.highlight}
                        </p>
                      </div>

                      <div className="flex items-center justify-stretch sm:justify-end">
                        <button
                          type="button"
                          className="inline-flex w-full items-stretch rounded-full bg-pink-500 text-xs font-extrabold text-white hover:bg-pink-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950 sm:w-auto"
                        >
                          <span className="px-6 py-3">Pegar cupom</span>
                          <span className="relative flex items-stretch pr-2">
                            <span className="relative z-10 -mr-3 grid place-items-center rounded-full bg-white/25 px-5 py-3">
                              {coupon.code}
                            </span>
                            <span
                              aria-hidden="true"
                              className="grid w-14 place-items-center rounded-full border-2 border-dashed border-white/70 bg-white/10"
                            />
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
