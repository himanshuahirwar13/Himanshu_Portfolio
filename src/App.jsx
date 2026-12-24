
import { useEffect, useState } from 'react'

/* ---------- Your content: edit here ---------- */
const PROFILE = {
  name: 'Himanshu Ahirwar',
  role: 'Application Support Engineer',
  location: 'Bengaluru, India',
  email: 'himanshu.cse2023@gmail.com',
  phone: '+91 9806724786',
  resume: '/Himanshu_Ahirwar_Resume.pdf',
  summary:
    'I have 2.5 years of application support experience, primarily supporting BFSI loan-processing applications in live production. My support skills are transferable across domains, and I am comfortable working with applications in any industry. I triage incidents, investigate issues using logs, monitoring and SQL, and coordinate with teams through resolution.',
}

const SKILLS = [
  { title: 'Application support', items: ['L1/L2 production support', 'Incident management', 'Troubleshooting', 'Impact analysis', 'Root cause identification', 'Stakeholder communication'] },
  { title: 'Monitoring and observability', items: ['Grafana', 'Dynatrace', 'Splunk', 'Proactive alert monitoring', 'Transaction-flow tracking', 'Service availability checks'] },
  { title: 'Database', items: ['SQL', 'Oracle', 'Backend data validation', 'Transaction verification', 'Data-issue investigation'] },
  { title: 'Operating systems', items: ['Linux/Unix', 'Log analysis', 'Process and service checks', 'Server-health indicators'] },
  { title: 'ITSM and ITIL', items: ['ServiceNow', 'Incident and service request management', 'SLA management', 'Escalation', 'Problem management', 'RCA'] },
  { title: 'Release support', items: ['Pre-deployment checks', 'Smoke testing', 'Post-deployment validation', 'Release coordination'] },
]

const EXPERIENCE = {
  company: 'ALFA Information Technologies',
  role: 'Application Support Engineer',
  period: 'June 2024 – Present',
  place: 'Bengaluru, India',
  groups: [
    {
      title: 'Incident and production support',
      points: [
        'Resolve L1/L2 production incidents for business-critical applications within SLA, supporting service availability and smooth business operations.',
        'Troubleshoot failed transactions, timeouts, service failures and application errors using a structured, repeatable approach.',
        'Perform impact analysis, fix in-scope issues independently and escalate to Development, Database or Infrastructure teams with complete evidence.'
      ]
    },
    {
      title: 'Monitoring and backend troubleshooting',
      points: [
        'Monitor application health, transaction flows, service availability and alerts in Grafana, Dynatrace and Splunk to act before the business is affected.',
        'Analyze application and system logs to find exceptions, recurring error patterns and probable root causes.',
        'Write and run SQL queries on Oracle to validate transactions, verify records and investigate data discrepancies.',
        'Check logs, processes, services and server health on Linux to separate application faults from infrastructure faults quickly.'
      ]
    },
    {
      title: 'ITSM, SLA and RCA',
      points: [
        'Create, update, escalate and close incidents and service requests in ServiceNow within defined SLA timelines.',
        'Own the full incident lifecycle: ticket creation, analysis, escalation, resolution tracking, validation and closure.',
        'Contribute to RCA for recurring and critical incidents by documenting symptoms, root cause, resolution and preventive actions.'
      ]
    },
    {
      title: 'Release support and stability',
      points: [
        'Support releases through pre-deployment checks, smoke testing and post-deployment validation to confirm stability after go-live.',
        'Track recurring issues and maintain support documentation and knowledge articles to reduce repeat incidents.',
        'Coordinate with technical and business teams from investigation through closure, keeping stakeholders informed at every stage.'
      ]
    },
  ],
}

const FLOW = [
  { step: 'Detect', text: 'Alerts and transaction flows in Grafana, Dynatrace and Splunk show something is wrong.' },
  { step: 'Triage', text: 'Check impact on business journeys and set priority against the SLA.' },
  { step: 'Analyze', text: 'Read logs on Linux, trace the failing service, and verify records with SQL on Oracle.' },
  { step: 'Fix or escalate', text: 'Fix what is in scope. Otherwise hand over to Dev, DB or Infra with complete evidence.' },
  { step: 'Close and prevent', text: 'Validate, close the ServiceNow ticket, and document RCA and preventive actions.' },
]

const TRIAGE_LOG = [
  ['alert', 'Grafana: transaction timeouts rising'],
  ['trace', 'Dynatrace: slow service call isolated'],
  ['logs', 'Splunk: repeated exception pattern found'],
  ['verify', 'SQL on Oracle: affected records checked'],
  ['act', 'Escalated to DB team with evidence'],
  ['ticket', 'ServiceNow updated, SLA on track'],
]

const NAV = [
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['How I work', '#workflow'],
  ['Contact', '#contact']
]

/* ---------- Gmail helper ---------- */
const getGmailLink = (subject = '') => {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PROFILE.email,
    ...(subject ? { su: subject } : {}),
  })

  return `https://mail.google.com/mail/?${params.toString()}`
}

/* ---------- Small pieces ---------- */
function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-28 sm:scroll-mt-32 border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>

        {intro && (
          <p className="mt-3 max-w-2xl text-lg text-ink/70">
            {intro}
          </p>
        )}

        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

function TriageConsole() {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [shown, setShown] = useState(reduce ? TRIAGE_LOG.length : 0)

  useEffect(() => {
    if (shown >= TRIAGE_LOG.length) return

    const id = setTimeout(
      () => setShown((n) => n + 1),
      shown === 0 ? 450 : 550
    )

    return () => clearTimeout(id)
  }, [shown])

  const labels = {
    alert: 'ALERT',
    trace: 'TRACE',
    logs: 'LOGS',
    verify: 'SQL CHECK',
    act: 'ACTION',
    ticket: 'TICKET',
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#101827] text-white shadow-2xl shadow-ink/25"
      aria-label="Illustrative production incident triage flow"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Live support workflow
          </p>

          <h2 className="mt-1 font-display text-base font-bold">
            Production incident triage
          </h2>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
          DEMO
        </span>
      </div>

      <div className="px-5 py-4">
        <div className="mb-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/[0.06] px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-white/45">System</p>
            <p className="mt-1 text-xs font-semibold text-white/90">Business app</p>
          </div>

          <div className="rounded-lg bg-white/[0.06] px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-white/45">Priority</p>
            <p className="mt-1 text-xs font-semibold text-amber-300">P2 · High</p>
          </div>

          <div className="rounded-lg bg-white/[0.06] px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-white/45">SLA</p>
            <p className="mt-1 text-xs font-semibold text-emerald-300">Tracking</p>
          </div>
        </div>

        <ol className="space-y-2">
          {TRIAGE_LOG.map(([key, value], index) => {
            const visible = index < shown

            return (
              <li
                key={key}
                className={`grid grid-cols-[5.25rem_1fr] items-center gap-3 rounded-lg border px-3 py-2.5 transition-all duration-300 ${
                  visible
                    ? 'translate-y-0 border-white/10 bg-white/[0.055] opacity-100'
                    : 'translate-y-1 border-transparent bg-white/[0.025] opacity-35'
                }`}
              >
                <span className="font-mono text-[10px] font-bold tracking-wide text-emerald-300">
                  {labels[key]}
                </span>

                <span className="text-xs leading-5 text-white/85">
                  {visible ? value : 'Waiting for previous check…'}
                </span>
              </li>
            )
          })}
        </ol>

        <div className="mt-4 border-t border-white/10 pt-3">
          <div className="mb-2 flex items-center justify-between text-[10px] font-medium text-white/50">
            <span>Incident handling progress</span>

            <span className="font-mono text-emerald-300">
              {Math.round((shown / TRIAGE_LOG.length) * 100)}%
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${(shown / TRIAGE_LOG.length) * 100}%` }}
            />
          </div>

          <p className="mt-2 text-[10px] text-white/45">
            Detect → Investigate → Validate → Resolve → Document
          </p>
        </div>
      </div>
    </div>
  )
}

function CopyButton({ text }) {
  const [done, setDone] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setDone(true)
      setTimeout(() => setDone(false), 1800)
    } catch {
      // Clipboard permission unavailable
    }
  }

  return (
    <button
      onClick={copy}
      className="rounded-lg border-0 bg-[#2447F5] px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-800"
    >
      {done ? 'Copied!' : 'Copy email'}
    </button>
  )
}

/* ---------- Page ---------- */
export default function App() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <nav
          className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4"
          aria-label="Main"
        >
          <a
            href="#top"
            className="min-w-0 font-display text-lg font-extrabold leading-tight sm:text-2xl lg:text-3xl"
          >
            Himanshu Ahirwar
          </a>

          <ul className="hidden items-center gap-5 text-sm font-semibold text-ink/75 lg:flex xl:gap-7">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a
                  className="whitespace-nowrap transition-colors hover:text-brand"
                  href={h}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={PROFILE.resume}
            download
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-brand/90 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            Download resume
          </a>
        </nav>
      </header>

      <main id="top">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.1fr_.9fr] lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-ok" />
              Open to new opportunities · Ready to relocate anywhere
            </p>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              I keep business-critical applications running when production breaks.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.resume}
                download
                className="rounded-lg bg-brand px-5 py-3 font-bold text-white hover:bg-brand/90"
              >
                Download resume (PDF)
              </a>

              {/* UPDATED EMAIL BUTTON */}
              <a
                href={getGmailLink('Job Opportunity - Application Support Engineer')}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-ink/20 bg-white px-5 py-3 font-bold hover:border-brand hover:text-brand"
              >
                Email me
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}
                className="rounded-lg border border-ink/20 bg-white px-5 py-3 font-bold hover:border-brand hover:text-brand"
              >
                Call {PROFILE.phone}
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ['Role', 'Application Support, L1/L2'],
                ['Experience', '2.5 years'],
                ['Domain', 'Open to all domains']
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-ink/60">{k}</dt>
                  <dd className="font-display text-lg font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="w-full self-start lg:-translate-y-6">
            <TriageConsole />
          </div>
        </div>

        <Section
          id="skills"
          title="Skills"
          intro="The tools and practices I use to support applications, troubleshoot incidents and maintain production stability across domains."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-line bg-white p-5"
              >
                <h3 className="font-display text-lg font-bold">{s.title}</h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <li
                      key={i}
                      className="rounded-md bg-paper px-2.5 py-1 text-sm font-semibold text-ink/80"
                    >
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl font-extrabold">
                  {EXPERIENCE.company}
                </h3>

                <p className="text-lg font-semibold text-brand">
                  {EXPERIENCE.role}
                </p>
              </div>

              <p className="text-ink/70">
                {EXPERIENCE.period} · {EXPERIENCE.place}
              </p>
            </div>

            <div className="mt-6 divide-y divide-line border-t border-line">
              {EXPERIENCE.groups.map((g, i) => (
                <details
                  key={g.title}
                  open={i === 0}
                  className="group py-4"
                >
                  <summary className="flex cursor-pointer items-center justify-between font-display text-lg font-bold">
                    {g.title}

                    <span
                      className="text-brand transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>

                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink/80 marker:text-brand">
                    {g.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <Section
          id="workflow"
          title="How I handle an incident"
          intro="The same five steps, every time, from the first alert to the final RCA."
        >
          <ol className="grid gap-4 md:grid-cols-5">
            {FLOW.map((f, i) => (
              <li
                key={f.step}
                className="relative rounded-xl border border-line bg-white p-5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink font-mono text-sm text-white">
                  {i + 1}
                </span>

                <h3 className="mt-4 font-display text-lg font-bold">
                  {f.step}
                </h3>

                <p className="mt-2 text-[15px] leading-relaxed text-ink/75">
                  {f.text}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" title="Education">
          <div className="max-w-xl rounded-xl border border-line bg-white p-6">
            <h3 className="font-display text-xl font-bold">
              Bachelor of Technology (B.Tech)
            </h3>

            <p className="mt-1 text-ink/75">
              Computer Science and Engineering · SIRT, Bhopal
            </p>
          </div>
        </Section>

        <section
          id="contact"
          className="scroll-mt-28 sm:scroll-mt-32 bg-ink py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Let's talk about your application support needs
            </h2>

            <p className="mt-3 max-w-2xl text-lg text-white/70">
              Hiring for application support, L1/L2 production support or incident management? My professional experience is in the BFSI domain, but I am comfortable supporting applications across any domain and learning new business processes. I am open to relocation. Send me a message or call.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {/* EMAIL CARD */}
              <div className="rounded-xl border border-white/15 p-5">
                <p className="text-sm text-white/60">Email</p>

                {/* UPDATED CLICKABLE EMAIL */}
                <a
                  href={getGmailLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all font-display text-lg font-bold hover:text-emerald-300"
                >
                  {PROFILE.email}
                </a>

                <div className="mt-3">
                  <CopyButton text={PROFILE.email} />
                </div>
              </div>

              {/* PHONE CARD */}
              <div className="rounded-xl border border-white/15 p-5">
                <p className="text-sm text-white/60">Phone</p>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}
                  className="mt-1 block font-display text-lg font-bold hover:text-emerald-300"
                >
                  {PROFILE.phone}
                </a>
              </div>

              {/* LOCATION CARD */}
              <div className="rounded-xl border border-white/15 p-5">
                <p className="text-sm text-white/60">Location</p>

                <p className="mt-1 font-display text-lg font-bold">
                  {PROFILE.location}
                </p>

                <p className="mt-1 text-white/70">
                  Open to any location
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-8 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {PROFILE.name}
      </footer>
    </>
  )
}
