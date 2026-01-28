import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - glimm",
  description: "Privacy Policy for glimm - Learn how we protect your data",
}

export default function PrivacyPolicyPage() {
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

        <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last updated: January 29, 2025</p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Overview</h2>
            <p className="text-muted-foreground leading-relaxed">
              glimm is designed with privacy as a core principle. Your memories belong to you, and we&apos;ve built our app to ensure they stay that way. This policy explains how glimm handles your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Data Storage</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All your photos and notes are stored in <strong>your personal iCloud account</strong> using Apple&apos;s CloudKit technology. This means:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Your data is encrypted and stored in your private iCloud container</li>
              <li>We (the developers) cannot access, view, or read your photos or notes</li>
              <li>Your data syncs automatically across your devices signed into the same iCloud account</li>
              <li>Deleting the app removes local data, but your iCloud data remains until you delete it</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Data We Do NOT Collect</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>We do not collect your photos or journal entries</li>
              <li>We do not collect your location data</li>
              <li>We do not collect personal information like name, email, or phone number</li>
              <li>We do not use analytics that track individual users</li>
              <li>We do not sell any data to third parties</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Permissions</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              glimm requests the following permissions:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li><strong>Camera:</strong> To capture photos when you respond to notifications</li>
              <li><strong>Notifications:</strong> To send random reminders throughout your day</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              These permissions are used solely for the app&apos;s core functionality and can be revoked at any time in your device settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Local Processing</h2>
            <p className="text-muted-foreground leading-relaxed">
              All photo processing happens on your device. Photos are never uploaded to our servers because we don&apos;t have servers that handle user content. The only network communication is between your device and Apple&apos;s iCloud servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Data Deletion</h2>
            <p className="text-muted-foreground leading-relaxed">
              You have complete control over your data. To delete your data:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mt-4">
              <li>Delete individual memories within the app</li>
              <li>Delete all app data through iPhone Settings → General → iPhone Storage → glimm</li>
              <li>Remove iCloud data through Settings → [Your Name] → iCloud → Manage Storage</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Children&apos;s Privacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              glimm is not directed at children under 13. We do not knowingly collect any information from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have questions about this privacy policy, please contact us at{" "}
              <a href="mailto:privacy@glimm.app" className="text-foreground underline hover:no-underline">
                privacy@glimm.app
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
