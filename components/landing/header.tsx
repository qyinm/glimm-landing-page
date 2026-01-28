"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div
        className={`mx-auto transition-all duration-300 ease-out ${
          isScrolled ? "max-w-md" : "max-w-6xl"
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-full bg-background/80 backdrop-blur-xl border border-border/50 shadow-sm transition-all duration-300 ${
            isScrolled ? "px-4 py-2" : "px-6 py-3"
          }`}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/glimm-logo.png"
              alt="glimm"
              width={isScrolled ? 28 : 32}
              height={isScrolled ? 28 : 32}
              className="rounded-lg transition-all duration-300"
            />
            <span
              className={`font-semibold text-foreground group-hover:opacity-80 transition-all duration-300 ${
                isScrolled ? "text-base" : "text-lg"
              }`}
            >
              glimm
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="https://x.com/quseun"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              X
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
