import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Chirp – Terms of Use",
  description:
    "Understand the simple rules for using Chirp on macOS. Fair license, reasonable limitations, and plain English explanations.",
  keywords: [
    "Chirp",
    "Terms of Use",
    "EULA",
    "macOS time tracking",
    "Connor Hammond",
  ],
  openGraph: {
    title: "Chirp Terms of Use",
    description:
      "Review the Terms of Use for Chirp. We keep them friendly, fair, and easy to read.",
    url: "https://hmndstudios.com/chirp/terms",
    type: "website",
  },
};

const brand = {
  blue: "#2f6bff",
  orange: "#ff814a",
};

const tocItems = [
  { id: "acceptance", label: "Using Chirp" },
  { id: "license", label: "License & Ownership" },
  { id: "payments", label: "Payments & Trials" },
  { id: "acceptable-use", label: "Acceptable Use" },
  { id: "updates-support", label: "Updates & Support" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "limitation", label: "Limitation of Liability" },
  { id: "termination", label: "Ending This Agreement" },
  { id: "law", label: "Governing Law" },
  { id: "contact", label: "Questions" },
];

const commitments = [
  {
    title: "Straightforward License",
    body: "One purchase on the Mac App Store unlocks Chirp for a single Apple ID.",
  },
  {
    title: "Reasonable Support",
    body: "Email replies within two business days for billing or technical issues.",
  },
  {
    title: "Plain English",
    body: "Every section includes a short summary so you know what it really means.",
  },
];

const Section = ({
  id,
  title,
  plainEnglish,
  children,
}: {
  id: string;
  title: string;
  plainEnglish: string;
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
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-base text-slate-700">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        In plain English
      </p>
      <p className="mt-2 text-slate-700">{plainEnglish}</p>
    </div>
  </section>
);

export default function ChirpTermsOfUse() {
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
              <h1 className="text-3xl font-bold text-slate-900">Terms of Use</h1>
              <p className="text-base text-slate-600">
                Last updated: November 10, 2025
              </p>
            </div>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            These Terms explain how you may install and use Chirp. We keep the
            legal language in place while pairing each section with a friendly
            summary. If you have any questions, just send an email and we will
            clarify anything that feels unclear.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-[#2f6bff]">
            <Link href="/chirp/privacy" className="underline-offset-4 hover:underline">
              View the Privacy Policy
            </Link>
            <span className="text-slate-400">•</span>
            <Link href="mailto:connor@hmndstudios.com" className="underline-offset-4 hover:underline">
              Request a PDF copy
            </Link>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {commitments.map((commitment) => (
            <div
              key={commitment.title}
              className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {commitment.title}
              </h3>
              <p className="mt-2 text-base text-slate-600">{commitment.body}</p>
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
            <Section
              id="acceptance"
              title="Using Chirp"
              plainEnglish="Download Chirp from the Mac App Store, follow the App Store rules, and use the app only if you agree to these terms."
            >
              <p>
                By downloading, installing, or using Chirp you agree to these
                Terms of Use and to Apple&apos;s App Store Terms and Conditions.
                If you do not accept them, please do not install or use the app.
              </p>
              <p>
                You must be at least 16 years old to use Chirp or have consent
                from a parent/guardian. By continuing, you confirm that the
                information you provide is accurate and that you are using the
                app for lawful purposes.
              </p>
            </Section>

            <Section
              id="license"
              title="License & Ownership"
              plainEnglish="You get a personal, non-transferable license. The Chirp name, code, and design stay with Connor Hammond / Wasatch App Development LLC."
            >
              <p>
                When you purchase Chirp you receive a limited, non-exclusive,
                non-transferable license to install and use the app on devices
                associated with your Apple ID. All rights, title, and interest in
                Chirp (including the software, brand assets, copy, and artwork)
                remain with Connor Hammond / Wasatch App Development LLC.
              </p>
              <p>
                You may not reverse engineer, decompile, resell, sublicense, or
                distribute Chirp without written permission. Open-source
                libraries shipped with Chirp retain their original licenses.
              </p>
            </Section>

            <Section
              id="payments"
              title="Payments, Trials & Refunds"
              plainEnglish="The Mac App Store handles billing. Apple sets refund policies, but we will help you request one if needed."
            >
              <p>
                All purchases, trials, and refunds are processed by Apple via the
                Mac App Store. Pricing may change in the future; any change will
                be displayed by Apple before you confirm a purchase.
              </p>
              <p>
                If you experience billing issues, email{" "}
                <Link
                  href="mailto:connor@hmndstudios.com"
                  className="font-medium text-[#2f6bff]"
                >
                  connor@hmndstudios.com
                </Link>{" "}
                and we will help you work with Apple Support to resolve it.
              </p>
            </Section>

            <Section
              id="acceptable-use"
              title="Acceptable Use"
              plainEnglish="Use Chirp responsibly. Don’t break the law, spam others, or try to exploit the app."
            >
              <p>You agree not to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Use Chirp for any unlawful or abusive purpose.</li>
                <li>Attempt to interfere with or probe the app’s security.</li>
                <li>
                  Upload code or content that could harm other users or violate
                  anyone’s rights.
                </li>
                <li>
                  Misrepresent your identity when requesting support or access.
                </li>
              </ul>
              <p>
                Violating these rules may result in immediate termination of
                access and, if necessary, reporting to Apple.
              </p>
            </Section>

            <Section
              id="updates-support"
              title="Updates & Support"
              plainEnglish="We release updates as needed and provide best-effort email support, but we can’t promise every future feature."
            >
              <p>
                Chirp receives updates that may add features, fix bugs, or adjust
                compatibility with new macOS versions. We may discontinue
                features that are outdated or no longer useful.
              </p>
              <p>
                Support is available via email at{" "}
                <Link
                  href="mailto:connor@hmndstudios.com"
                  className="font-medium text-[#2f6bff]"
                >
                  connor@hmndstudios.com
                </Link>
                . We aim to respond within two business days. Support is
                provided in English.
              </p>
            </Section>

            <Section
              id="disclaimers"
              title="Disclaimers"
              plainEnglish="Chirp is provided as-is. We try to keep it accurate, but we can’t guarantee it will meet every need."
            >
              <p>
                Chirp is provided “as is” and “as available.” To the fullest
                extent permitted by law, Wasatch App Development LLC disclaims all warranties,
                whether express or implied, including merchantability, fitness
                for a particular purpose, accuracy, and non-infringement.
              </p>
              <p>
                We do not guarantee uninterrupted use or that the software will
                always be error-free, though we work hard to maintain a stable
                experience.
              </p>
            </Section>

            <Section
              id="limitation"
              title="Limitation of Liability"
              plainEnglish="If something goes wrong, our liability is limited to what you paid for Chirp."
            >
              <p>
                To the extent permitted by law, Wasatch App Development LLC, its affiliates, and
                contributors will not be liable for any indirect, incidental,
                special, or consequential damages arising from your use of Chirp.
              </p>
              <p>
                Our total liability for any claim will not exceed the amount you
                paid (if any) for the app in the 12 months preceding the event.
              </p>
            </Section>

            <Section
              id="termination"
              title="Ending This Agreement"
              plainEnglish="You can remove Chirp whenever you like; we can revoke access if you break the rules."
            >
              <p>
                You may terminate this agreement at any time by deleting the app
                and stopping use. We may suspend or terminate your license if you
                breach these Terms or if required by law.
              </p>
              <p>
                Sections that should reasonably survive termination — including
                ownership, disclaimers, and limitations of liability — will
                continue to apply.
              </p>
            </Section>

            <Section
              id="law"
              title="Governing Law"
              plainEnglish="Any disputes will be handled under the laws of the State of California, USA."
            >
              <p>
                These Terms are governed by the laws of the State of California,
                USA, without regard to conflict of law principles. Any disputes
                will be resolved in the state or federal courts located in San
                Francisco County, California.
              </p>
            </Section>

            <Section
              id="contact"
              title="Questions or Concerns"
              plainEnglish="Email connor@hmndstudios.com for anything related to these Terms."
            >
              <p>
                We welcome feedback. Send questions to{" "}
                <Link
                  href="mailto:connor@hmndstudios.com"
                  className="font-medium text-[#2f6bff]"
                >
                  connor@hmndstudios.com
                </Link>{" "}
                and we will get back to you within two business days.
              </p>
            </Section>
          </div>
        </div>

        <footer className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Need a different format?
              </p>
              <p className="text-lg text-slate-700">
                Reach out and we will send a PDF or answer legal/security
                questionnaires.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="mailto:connor@hmndstudios.com"
                className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300/50 transition hover:bg-slate-800"
              >
                Contact Connor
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
