import { services, process } from "@/lib/data/services";
import { works } from "@/lib/data/works";
import { profile } from "@/lib/data/profile";
import { gmailCompose } from "@/lib/mail";

/** Freelance offer: what I build, from what price, and how working together goes. */
export default function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden border-b border-line py-24 sm:py-32"
      style={{
        background:
          "radial-gradient(70% 60% at 85% 0%, #0d2f38 0%, transparent 60%), radial-gradient(60% 60% at 0% 100%, #1a0b33 0%, transparent 60%), #050505",
      }}
    >
      <div className="container-page relative">
        <div className="eyebrow flex items-center gap-3 text-accent">
          <span className="inline-block h-px w-6 bg-accent" aria-hidden />
          Services
        </div>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="display-title max-w-3xl text-4xl sm:text-6xl" data-no-split>
            What I can build for you.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-mist sm:text-base">
            Clear scope, fixed prices and a live preview link from day one. Every project ships
            mobile-ready, fast and yours to keep.
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s) => {
            const example = s.example ? works.find((w) => w.slug === s.example) : undefined;
            return (
              <article
                key={s.name}
                className={`relative flex flex-col p-7 transition-colors sm:p-8 ${
                  s.featured ? "bg-[#0b1a1f]" : "bg-ink hover:bg-ink-2"
                }`}
              >
                <div className="mb-4 h-5">
                  {s.featured && (
                    <span className="inline-block rounded-full bg-accent px-3 py-1 font-mono text-[9px] font-semibold uppercase leading-none tracking-[0.15em] text-black">
                      Most popular
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-black uppercase tracking-wide text-paper">{s.name}</h3>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-3xl font-black text-accent">{s.price}</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                  {s.timeline}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-mist">{s.pitch}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-paper/90">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-accent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  {example?.live ? (
                    <a
                      href={example.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist transition-colors hover:text-accent"
                    >
                      Example: {example.title} ↗
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                      Demo on request
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* how it works */}
        <div className="mt-20">
          <div className="eyebrow text-fog">How we work together</div>
          <ol className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="border-t border-line-strong pt-5">
                <div className="font-mono text-xs tracking-[0.25em] text-accent">{p.step}</div>
                <div className="mt-2 text-base font-black uppercase tracking-wide text-paper">{p.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-mist">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 border border-line p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="text-lg font-black uppercase tracking-wide text-paper">Have a project in mind?</div>
            <p className="mt-1 text-sm text-mist">Send a short message — you&apos;ll get a quote within 24 hours.</p>
          </div>
          <a
            href={gmailCompose(profile.email, "Project inquiry", "Hi Renchin,\n\nI'd like a quote for:\n\nBudget:\nDeadline:\n")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid shrink-0"
          >
            Get a free quote
          </a>
        </div>
      </div>
    </section>
  );
}
