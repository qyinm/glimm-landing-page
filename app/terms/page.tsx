import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service - glimm",
  description: "Terms of Service for glimm",
}

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
        <p className="text-muted-foreground mb-12">Last updated: January 29, 2025</p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Agreement to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By downloading, installing, or using glimm, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the app.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Description of Service</h2>
            <p className="text-muted-foreground leading-relaxed">
              glimm is a personal journal application that sends random notifications throughout your day, prompting you to capture photos and notes of your current moment. All content is stored locally on your device and in your personal iCloud account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">User Responsibilities</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You agree to:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Use the app only for personal, non-commercial purposes</li>
              <li>Not use the app for any illegal or unauthorized purpose</li>
              <li>Not attempt to reverse engineer, decompile, or disassemble the app</li>
              <li>Maintain the security of your iCloud account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Your Content</h2>
            <p className="text-muted-foreground leading-relaxed">
              You retain all rights to the photos and notes you create using glimm. We do not claim any ownership over your content. Since all data is stored in your personal iCloud account, you are responsible for backing up your content.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed">
              The glimm app, including its design, code, and branding, is owned by us and protected by intellectual property laws. You may not copy, modify, or distribute the app without our permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Third-Party Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              glimm uses Apple&apos;s iCloud and CloudKit services for data storage and synchronization. Your use of these services is subject to Apple&apos;s terms and conditions. We are not responsible for the availability or performance of iCloud services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Disclaimer of Warranties</h2>
            <p className="text-muted-foreground leading-relaxed">
              glimm is provided &quot;as is&quot; without warranties of any kind, either express or implied. We do not guarantee that the app will be error-free, uninterrupted, or meet your specific requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of data, arising from your use of glimm.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these terms at any time. We will notify users of significant changes through app updates or by posting notice on our website. Continued use of the app after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Termination</h2>
            <p className="text-muted-foreground leading-relaxed">
              You may stop using glimm at any time by deleting the app. We reserve the right to terminate or suspend access to the app for users who violate these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These terms shall be governed by and construed in accordance with the laws of the Republic of Korea, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have questions about these terms, please contact us at{" "}
              <a href="mailto:support@glimm.app" className="text-foreground underline hover:no-underline">
                support@glimm.app
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
