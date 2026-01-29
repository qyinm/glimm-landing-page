import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Changelog - glimm",
  description: "What's new in glimm - Updates and improvements",
}

const changelog = [
  {
    version: "1.0.0",
    date: "January 29, 2025",
    title: "Initial Release",
    changes: [
      "Random notifications throughout your day",
      "Quick photo capture with optional notes",
      "Calendar view to browse your memories",
      "Timeline of all captured moments",
      "Customizable notification schedule (quiet hours)",
      "iCloud sync across all your devices",
    ],
  },
]

export default function ChangelogPage() {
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

        <h1 className="text-4xl font-bold text-foreground mb-4">Changelog</h1>
        <p className="text-muted-foreground mb-12">
          New updates and improvements to glimm.
        </p>

        <div className="space-y-12">
          {changelog.map((release) => (
            <article key={release.version} className="relative pl-8 border-l-2 border-border">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-foreground" />
              <div className="mb-4">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm font-mono px-2 py-0.5 bg-secondary rounded-md text-foreground">
                    v{release.version}
                  </span>
                  <span className="text-sm text-muted-foreground">{release.date}</span>
                </div>
                <h2 className="text-2xl font-semibold text-foreground">{release.title}</h2>
              </div>
              <ul className="space-y-2">
                {release.changes.map((change, index) => (
                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-foreground mt-1.5">•</span>
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            Follow{" "}
            <a
              href="https://x.com/quseun"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline hover:no-underline"
            >
              @quseun
            </a>{" "}
            on X for the latest updates.
          </p>
        </div>
      </div>
    </main>
  )
}
