import { termsOfService } from "../content/termsOfService";

export default function TermsOfServicePage() {
  return (
    <main className="w-full px-6 py-10">
      <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <h1 className="text-2xl font-extrabold text-neutral-800">
          {termsOfService.title}
        </h1>

        <p className="mt-6 text-neutral-700">{termsOfService.intro}</p>

        <div className="mt-8 space-y-6">
          {termsOfService.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="text-base font-extrabold text-neutral-800">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="mt-2 text-sm text-neutral-700">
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
