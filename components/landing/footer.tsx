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
            <Link
              href="https://x.com/quseun"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              X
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
