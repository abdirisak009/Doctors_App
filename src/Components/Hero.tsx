export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-slate-200/80 bg-linear-to-b from-white via-teal-50/40 to-slate-50"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-teal-400/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-400/12 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            Trusted care, online & in clinic
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Healthcare that fits{" "}
            <span className="bg-linear-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              your life
            </span>
            , not the other way around.
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-slate-600 sm:text-xl">
            Book verified doctors, manage visits, and get reminders — all in one
            place. MedCare keeps your health journey simple and human.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-teal-600 to-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/25 transition hover:from-teal-500 hover:to-emerald-500 hover:shadow-xl hover:shadow-teal-600/30"
            >
              Book an appointment
            </a>
            <a
              href="#doctors"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-8 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition hover:border-teal-200 hover:bg-teal-50/80 hover:text-teal-900"
            >
              Find a doctor
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-8 sm:max-w-md sm:gap-6">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Specialists
              </dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums text-slate-900">120+</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Appointments
              </dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums text-slate-900">50k+</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Rating
              </dt>
              <dd className="mt-1 flex items-baseline gap-1 text-2xl font-bold text-slate-900">
                4.9
                <span className="text-sm font-semibold text-amber-500" aria-hidden>
                  ★
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:justify-self-end">
          <div className="relative mx-auto max-w-md rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5 ring-1 ring-slate-900/5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Next visit</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  Dr. Amina Hassan
                </p>
                <p className="text-sm text-teal-700">General medicine · Video call</p>
              </div>
              <span className="shrink-0 rounded-xl bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
                Confirmed
              </span>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-teal-500 to-emerald-600 text-sm font-bold text-white">
                AH
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  Tomorrow, 10:30 AM
                </p>
                <p className="text-xs text-slate-500">Reminder sent · Add to calendar</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Secure messaging with your care team
              </li>
              <li className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Prescriptions & lab results in one timeline
              </li>
            </ul>
          </div>

          <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-lg sm:block">
            <p className="font-semibold text-slate-900">Avg. wait time</p>
            <p className="text-2xl font-bold text-teal-600">Under 15 min</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
