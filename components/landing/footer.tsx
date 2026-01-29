import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="py-16 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/glimm-logo.png"
              alt="glimm"
              width={40}
              height={40}
              className="rounded-xl"
            />
            <span className="text-2xl font-semibold text-foreground group-hover:opacity-80 transition-opacity">
              glimm
            </span>
          </Link>

          <p className="text-muted-foreground text-center max-w-md">
            Capture life as it happens, not as you remember it.
          </p>

          <div className="flex items-center gap-8">
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
            <a
              href="mailto:support@dievas.ai"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
            <Link
              href="https://x.com/quseun"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Follow us on X (Twitter)"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
          </div>

          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} glimm
          </p>
        </div>
      </div>
    </footer>
  )
}
