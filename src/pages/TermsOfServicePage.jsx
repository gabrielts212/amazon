import { termsOfService } from "../content/termsOfService";

export default function TermsOfServicePage() {
  return (
    <main className="w-full px-6 py-10">
      <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
        <h1 className="text-2xl font-extrabold text-neutral-800 dark:text-neutral-100">
          {termsOfService.title}
        </h1>

        <p className="mt-6 text-neutral-700 dark:text-neutral-300">
          {termsOfService.intro}
        </p>

        <div className="mt-8 space-y-6">
          {termsOfService.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-base font-extrabold text-neutral-800 dark:text-neutral-100">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p
                  key={p}
                  className="mt-2 text-sm text-neutral-700 dark:text-neutral-300"
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
