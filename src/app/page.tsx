import Image from "next/image";

const highlights = [
  { label: "Students worldwide", value: "28k+" },
  { label: "Project-based lessons", value: "150" },
  { label: "Mentor network", value: "320" },
];

const pillars = [
  {
    title: "Live cohort journeys",
    description:
      "Learners advance together through 4-week sprints guided by passionate mentors who champion each student's goals.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-400" aria-hidden>
        <path
          fill="currentColor"
          d="M20.25 4.5H3.75A1.25 1.25 0 0 0 2.5 5.75v12.5A1.25 1.25 0 0 0 3.75 19.5h16.5a1.25 1.25 0 0 0 1.25-1.25V5.75A1.25 1.25 0 0 0 20.25 4.5Zm-5.75 10.88-2.37-2a1.25 1.25 0 0 0-1.26-.2l-4.62 1.86V7.5h12v6.5a1 1 0 0 1-1.8.63Z"
        />
      </svg>
    ),
  },
  {
    title: "Adaptive mastery",
    description:
      "Our AI mentor analyzes work in real time, nudging learners toward the next right challenge so they keep moving forward.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-400" aria-hidden>
        <path
          fill="currentColor"
          d="M19 3H5a2 2 0 0 0-2 2v12.76L8.62 14H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-9.5 7.25h-3v-1.5h3Zm4 0h-3v-1.5h3Zm4 0h-3v-1.5h3Z"
        />
      </svg>
    ),
  },
  {
    title: "Career-ready portfolio",
    description:
      "Every graduate leaves with a polished portfolio, real client projects, and the confidence to present their story.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-400" aria-hidden>
        <path
          fill="currentColor"
          d="M12 2a6 6 0 1 0 6 6 6 6 0 0 0-6-6Zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4Zm8 4.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 16.5V20h2v-3.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 .5.5V20h2Z"
        />
      </svg>
    ),
  },
];

const pathways = [
  {
    name: "STEM Explorers",
    summary:
      "Code robots, design simulations, and build sustainable tech products guided by university researchers.",
  },
  {
    name: "Creative Story Labs",
    summary:
      "Blend design, storytelling, and media production to craft narratives that advocate for real-world change.",
  },
  {
    name: "Startup Studio",
    summary:
      "Pitch, prototype, and launch ideas with support from founders, product strategists, and venture mentors.",
  },
];

const testimonials = [
  {
    quote:
      "I doubled my AP Computer Science score and landed an internship. The mentor feedback was spot-on every week.",
    name: "Mira Chen",
    role: "High school junior, Seattle",
  },
  {
    quote:
      "NovaLearn gave our district a turnkey enrichment program. Attendance and engagement are at an all-time high.",
    name: "Andre Whitaker",
    role: "Director of Innovation, Horizon ISD",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_55%),radial-gradient(circle_at_80%_20%,_rgba(14,116,144,0.4),_transparent_60%)]" />

      <header className="relative">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="NovaLearn logo"
              width={40}
              height={40}
              priority
            />
            <span className="text-lg font-semibold tracking-tight">NovaLearn</span>
          </div>
          <nav className="hidden items-center gap-10 text-sm font-medium text-slate-200 md:flex">
            <a href="#programs" className="transition hover:text-white">
              Programs
            </a>
            <a href="#approach" className="transition hover:text-white">
              Why NovaLearn
            </a>
            <a href="#success" className="transition hover:text-white">
              Success Stories
            </a>
          </nav>
          <a
            href="#signup"
            className="inline-flex items-center rounded-full bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/40 transition hover:bg-sky-300"
          >
            Join a cohort
          </a>
        </div>
      </header>

      <main className="relative">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-12">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                Future-ready learning
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Empower curious minds with project-based journeys that actually stick.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-200">
                NovaLearn pairs expert mentors, adaptive technology, and collaborative cohorts so every learner masters skills that matter—from AI literacy to creative leadership.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#signup"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-white/30 transition hover:bg-slate-100"
                >
                  Book a discovery call
                </a>
                <a
                  href="#programs"
                  className="inline-flex items-center justify-center rounded-full border border-slate-500 bg-transparent px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-200"
                >
                  Explore programs
                </a>
              </div>
              <div className="flex flex-wrap gap-8 pt-6 text-sm text-slate-300">
                {highlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <p className="text-3xl font-semibold text-white">{item.value}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <div className="absolute inset-0 -z-10 bg-[conic-gradient(at_top,_#38bdf8_0deg,_rgba(59,130,246,0.5)_140deg,_transparent_320deg)] opacity-40" />
                <h2 className="text-lg font-semibold text-white">This week in NovaLearn</h2>
                <p className="mt-3 text-sm text-slate-200">
                  Students are building ocean-rescue drones, developing climate action campaigns, and pitching ventures to impact investors.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-slate-900/60 p-3 text-center">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Live Labs
                    </p>
                    <p className="mt-2 text-xl font-semibold text-white">12</p>
                  </div>
                  <div className="rounded-2xl bg-slate-900/60 p-3 text-center">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Mentor hours
                    </p>
                    <p className="mt-2 text-xl font-semibold text-white">48</p>
                  </div>
                  <div className="rounded-2xl bg-slate-900/60 p-3 text-center">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Launches
                    </p>
                    <p className="mt-2 text-xl font-semibold text-white">6</p>
                  </div>
                </div>
                <div className="mt-8 rounded-2xl border border-sky-400/40 bg-sky-400/10 p-4 text-sm text-sky-100">
                  “When learners feel agency, they innovate for their communities. We build that muscle every single day.”
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="approach" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                A human-centered approach that scales with AI.
              </h2>
              <p className="text-base leading-7 text-slate-300">
                We combine project-based experiences with adaptive insights so educators can personalize learning for every student without burning out.
              </p>
              <a
                href="#signup"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
              >
                Partner with us
                <span aria-hidden>→</span>
              </a>
            </div>
            <div className="lg:col-span-2 grid gap-6 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="group h-full rounded-3xl border border-white/5 bg-white/5 p-6 transition hover:border-sky-400/40 hover:bg-sky-400/10"
                >
                  <div className="mb-4 inline-flex rounded-full bg-sky-500/10 p-3 text-sky-300">
                    {pillar.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="programs"
          className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/5 px-6 py-20 backdrop-blur"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
              Signature pathways
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Choose a journey designed for real-world impact.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Each pathway blends cross-disciplinary projects, industry mentorship, and measurable outcomes aligned to future-ready competencies.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {pathways.map((pathway) => (
              <div
                key={pathway.name}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-6 text-left shadow-xl shadow-slate-950/30"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white">{pathway.name}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-300">
                    {pathway.summary}
                  </p>
                </div>
                <a
                  href="#signup"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
                >
                  Download syllabus
                  <span aria-hidden>↗</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="success" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
                Trusted partners
              </span>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Districts and families trust NovaLearn to power deeper learning.
              </h2>
              <div className="mt-8 space-y-6 text-base leading-7 text-slate-300">
                <p>
                  We co-design blended experiences with forward-thinking schools, community hubs, and nonprofits to expand access to transformative learning.
                </p>
                <p>
                  Our learning scientists track engagement, mastery, and wellbeing so you can measure progress in real time and celebrate growth every week.
                </p>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
                  <p className="text-3xl font-semibold text-white">94%</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                    Course completion rate
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
                  <p className="text-3xl font-semibold text-white">3.8×</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                    Increase in project output
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
                  <p className="text-3xl font-semibold text-white">78%</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                    Learners submit portfolios
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/40"
                >
                  <blockquote className="text-base leading-7 text-slate-200">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-white">
                    {testimonial.name}
                    <span className="block text-xs font-normal uppercase tracking-[0.25em] text-slate-400">
                      {testimonial.role}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="signup"
          className="mx-auto max-w-5xl rounded-3xl border border-sky-400/50 bg-sky-400/15 px-6 py-16 text-center shadow-2xl shadow-sky-500/30"
        >
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Ready to launch deeper learning in your community?
          </h2>
          <p className="mt-4 text-base text-sky-100">
            Book a 20-minute discovery call to map goals, explore funding options, and craft an onboarding plan tailored to your learners.
          </p>
          <form className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <input
              type="email"
              placeholder="you@example.com"
              className="h-12 w-full max-w-sm rounded-full border border-transparent bg-white px-5 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400 focus:border-sky-500"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Schedule now
            </button>
          </form>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-sky-200">
            We respond within two business days
          </p>
        </section>
      </main>

      <footer className="mx-auto mt-20 max-w-6xl border-t border-white/10 px-6 py-10 text-sm text-slate-400">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NovaLearn Labs. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="mailto:hello@novalearn.com" className="transition hover:text-white">
              hello@novalearn.com
            </a>
            <a href="https://cal.com/novalearn" className="transition hover:text-white">
              Book a call
            </a>
            <a href="https://www.linkedin.com" className="transition hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
