import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Chirp – Privacy Policy",
  description:
    "Understand how Chirp keeps every second of your time-tracking data on your Mac. No accounts, tracking, or data sharing — ever.",
  keywords: [
    "Chirp",
    "Privacy Policy",
    "time tracking",
    "macOS",
    "local-first",
    "Connor Hammond",
  ],
  openGraph: {
    title: "Chirp Privacy Policy",
    description:
      "Chirp stores 100% of your time tracking data locally on your Mac. Learn how we protect your privacy.",
    url: "https://hmndstudios.com/chirp/privacy",
    type: "website",
  },
};

const brand = {
  blue: "#2f6bff",
  orange: "#ff814a",
};

const tocItems = [
  { id: "overview", label: "Overview" },
  { id: "data-we-collect", label: "What Data We Collect" },
  { id: "how-we-use-data", label: "How We Use Your Data" },
  { id: "storage-security", label: "Storage & Security" },
  { id: "idle-detection", label: "Idle Detection" },
  { id: "your-rights", label: "Your Privacy Rights" },
  { id: "manage-data", label: "Managing Your Data" },
  { id: "contact", label: "Contact & Support" },
];

const callouts = [
  {
    title: "Your Data Stays Local",
    body: "Time entries, schedules, and settings are stored only inside the Chirp sandbox on your Mac.",
    icon: "📱",
  },
  {
    title: "No Tracking or Ads",
    body: "Chirp ships without analytics SDKs, ad networks, or fingerprinting scripts.",
    icon: "🔒",
  },
  {
    title: "You Control Everything",
    body: "Export, back up, or delete your entire history at any time from the Settings panel.",
    icon: "💾",
  },
];

const trustIndicators = [
  "No account required",
  "0% data collection or selling",
  "100% on-device storage",
  "Transparent about our practices",
];

const versionHistory = [
  {
    version: "v1.0",
    date: "November 2025",
    note: "Initial public release of the Chirp Privacy Policy.",
  },
];

const Section = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-24 space-y-4">
    <div className="flex items-center gap-3">
      <span className="h-10 w-1 rounded-full bg-gradient-to-b from-[#2f6bff] to-[#ff814a]" />
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
    </div>
    <div className="space-y-4 text-lg leading-relaxed text-slate-700">
      {children}
    </div>
  </section>
);

export default function ChirpPrivacyPolicy() {
  return (
    <main className="px-4 py-16">
      <div className="mx-auto max-w-5xl space-y-12">
        <header className="rounded-3xl bg-white/90 p-8 shadow-xl shadow-slate-200/70 ring-1 ring-slate-100">
          <div className="flex flex-wrap items-center gap-6">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-semibold text-white shadow-lg"
              style={{
                background: `linear-gradient(130deg, ${brand.blue}, ${brand.orange})`,
              }}
            >
              C
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Chirp for macOS
              </p>
              <h1 className="text-3xl font-bold text-slate-900">
                Privacy Policy
              </h1>
              <p className="text-base text-slate-600">
                Last updated: November 10, 2025
              </p>
            </div>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            Chirp respects your privacy. All of your time tracking data stays on
            your Mac — never on our servers. This page explains what data the
            app uses, why it is needed, and the controls you have to manage it.
          </p>
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#2f6bff]/10 to-[#ff814a]/10 p-6">
            <p className="text-base font-semibold text-slate-900">
              Quick summary
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
              <li>No accounts, cloud sync, or server storage.</li>
              <li>
                Permissions like idle detection are optional and can be turned
                off at any time.
              </li>
              <li>
                You can export, reset, or delete your data whenever you need.
              </li>
            </ul>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {callouts.map((callout) => (
            <div
              key={callout.title}
              className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm"
            >
              <p className="text-3xl">{callout.icon}</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                {callout.title}
              </h3>
              <p className="mt-2 text-base text-slate-600">{callout.body}</p>
            </div>
          ))}
        </section>

        <div className="grid gap-10 lg:grid-cols-[240px,1fr]">
          <nav
            className="h-fit rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm"
            aria-label="Table of contents"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Jump to
            </p>
            <ul className="mt-4 space-y-3 text-base font-medium text-slate-600">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="transition-colors hover:text-[#2f6bff]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-12">
            <Section id="overview" title="Overview">
              <p>
                Chirp is a macOS time tracking app built with a local-first
                architecture. That means everything you record — projects, tags,
                durations, idle adjustments, and keyboard shortcuts — lives only
                on your device. We do not operate a backend service, and we
                never sell or rent any information about you.
              </p>
              <p>
                This policy covers the Chirp macOS application and any optional
                support interactions you initiate with Connor Hammond /
                Wasatch App Development LLC. It does not cover other Wasatch App
                Development LLC products, which have their own policies.
              </p>
            </Section>

            <Section id="data-we-collect" title="What Data We Collect">
              <ul className="list-disc space-y-3 pl-6 text-slate-700">
                <li>
                  <strong>Time tracking data:</strong> Projects, clients, tags,
                  notes, durations, snapshots, and manual adjustments you add in
                  the app.
                </li>
                <li>
                  <strong>Idle detection status:</strong> Whether you were
                  active or away so Chirp can pause timers and keep your reports
                  clean.
                </li>
                <li>
                  <strong>Preferences & shortcuts:</strong> Theme choices,
                  tracked work hours, reminder cadence, quick actions, and other
                  personalization data.
                </li>
              </ul>
              <p>
                That is it. Chirp does not collect analytics, crash logs, or
                device identifiers. Purchase information and billing is handled
                directly by Apple via the Mac App Store, and we never receive
                your payment details.
              </p>
            </Section>

            <Section id="how-we-use-data" title="How We Use Your Data">
              <p>Chirp uses the data above solely to power app features:</p>
              <ul className="list-disc space-y-2 pl-6 text-slate-700">
                <li>Render your daily, weekly, and monthly reports.</li>
                <li>
                  Resume timers exactly where you left off, even after closing
                  the app.
                </li>
                <li>
                  Surface helpful prompts — like “you have been idle” — so you
                  can keep accurate records.
                </li>
                <li>
                  Respect notification and reminder preferences you configured.
                </li>
              </ul>
              <p>
                We never use your data for advertising, profiling, or training
                AI models.
              </p>
            </Section>

            <Section id="storage-security" title="Storage & Security">
              <p>
                Your information is stored inside the Chirp sandbox on your Mac
                using an encrypted SQLite database managed by the operating
                system. macOS guards this sandbox so no other app can access it
                without your permission.
              </p>
              <p>
                Optionally, you can enable iCloud Drive or Time Machine backups.
                Any copy that leaves your machine is encrypted by Apple under
                their respective policies — Chirp never sees it.
              </p>
            </Section>

            <Section id="idle-detection" title="Idle Detection & Permissions">
              <p>
                Chirp can monitor general keyboard and mouse activity to detect
                when you have stepped away. This prevents you from billing time
                while you are not working.
              </p>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 text-base text-slate-700">
                <p className="font-semibold text-slate-900">In plain English</p>
                <p className="mt-2">
                  We only ask macOS whether input events have happened recently.
                  We do not read what you typed, capture your screen, or log app
                  usage.
                </p>
              </div>
              <p>
                You can turn idle detection off anytime in Settings → Privacy.
                Removing the permission immediately deletes the related
                metadata.
              </p>
            </Section>

            <Section id="your-rights" title="Your Privacy Rights">
              <ul className="list-disc space-y-2 pl-6 text-slate-700">
                <li>
                  <strong>Access:</strong> View your complete history directly
                  inside Chirp.
                </li>
                <li>
                  <strong>Export:</strong> Create CSV or JSON backups whenever
                  you want.
                </li>
                <li>
                  <strong>Correction:</strong> Edit any entry or project inline.
                </li>
                <li>
                  <strong>Deletion:</strong> Delete specific entries or wipe the
                  entire workspace from Settings → Advanced.
                </li>
              </ul>
              <p>
                For any additional privacy requests, email{" "}
                <Link
                  href="mailto:connor@hmndstudios.com"
                  className="font-medium text-[#2f6bff]"
                >
                  connor@hmndstudios.com
                </Link>
                .
              </p>
            </Section>

            <Section id="manage-data" title="Managing Your Data">
              <ol className="list-decimal space-y-2 pl-6 text-slate-700">
                <li>Open Chirp → Settings → Data.</li>
                <li>Choose Export to save a CSV or JSON archive.</li>
                <li>
                  Select Reset Workspace if you want to delete everything after
                  exporting.
                </li>
                <li>
                  Use macOS Time Machine/iCloud for encrypted device-level
                  backups.
                </li>
              </ol>
              <p>
                Chirp never keeps a copy after you remove it from your machine.
              </p>
            </Section>

            <Section id="contact" title="Contact & Support">
              <p>
                Have questions about this policy or need help deleting data?
                Email{" "}
                <Link
                  href="mailto:connor@hmndstudios.com"
                  className="font-medium text-[#2f6bff]"
                >
                  connor@hmndstudios.com
                </Link>{" "}
                and you will get a reply within two business days.
              </p>
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-5">
                <p className="text-base font-semibold text-slate-900">
                  Trust indicators
                </p>
                <ul className="mt-3 space-y-2 text-slate-700">
                  {trustIndicators.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-[#2f6bff]">✅</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Section>
          </div>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">Version History</h3>
          <ul className="mt-4 space-y-3 text-slate-700">
            {versionHistory.map((entry) => (
              <li key={entry.version}>
                <p className="font-medium text-slate-900">
                  {entry.version} · {entry.date}
                </p>
                <p>{entry.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <footer className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Need something else?
              </p>
              <p className="text-lg text-slate-700">
                Email{" "}
                <Link
                  href="mailto:connor@hmndstudios.com"
                  className="font-semibold text-[#2f6bff]"
                >
                  connor@hmndstudios.com
                </Link>{" "}
                and we will help you out.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://apps.apple.com"
                className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300/50 transition hover:bg-slate-800"
              >
                Download on the Mac App Store
              </Link>
              <Link
                href="https://hmndstudios.com"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Return to hmndstudios.com
              </Link>
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            © 2025 Connor Hammond · Wasatch App Development LLC. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
