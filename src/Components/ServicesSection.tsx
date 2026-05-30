const services = [
  {
    title: "Telehealth & in-person",
    description:
      "Same trusted doctors on video or at the clinic — switch anytime without losing context.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    className: "lg:col-span-2 lg:row-span-1",
  },
  {
    title: "Smart scheduling",
    description: "Real-time availability, wait-time estimates, and reminders you will actually read.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    className: "lg:col-span-1",
  },
  {
    title: "Labs & prescriptions",
    description: "Orders, results, and refills organized in one timeline — fewer phone tags.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    className: "lg:col-span-1",
  },
  {
    title: "Private by design",
    description: "Encrypted messaging, least-privilege access, and audit-friendly records for peace of mind.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    className: "lg:col-span-2",
  },
] as const;

const specialties = [
  "Family medicine",
  "Pediatrics",
  "Dermatology",
  "Mental health",
  "Cardiology",
  "Women’s health",
] as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Services
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Everything patients expect —{" "}
            <span className="bg-linear-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              built for busy teams
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            MedCare connects booking, visits, and follow-up so your practice feels calm,
            modern, and unmistakably professional.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:gap-5">
          {services.map((item) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200/80 hover:bg-white hover:shadow-md hover:shadow-teal-900/5 ${item.className}`}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-teal-400/10 blur-2xl transition group-hover:bg-teal-400/15"
                aria-hidden
              />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/20">
                {item.icon}
              </div>
              <h3 className="relative mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-slate-200/90 bg-linear-to-br from-slate-50 to-teal-50/40 p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <p className="text-sm font-semibold text-teal-800">Popular specialties</p>
            <p className="mt-1 text-slate-600">
              Search and filter by language, location, and insurance — coming next on your roadmap.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {specialties.map((label) => (
                <li key={label}>
                  <span className="inline-flex rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-900/5">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 shrink-0 lg:mt-0">
            <a
              href="#doctors"
              className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800 sm:w-auto"
            >
              Explore doctors
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
