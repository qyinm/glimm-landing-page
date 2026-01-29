"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCommunityOpen, setIsCommunityOpen] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)
  const communityRef = useRef<HTMLDivElement | null>(null)
  const [mobileMenuTop, setMobileMenuTop] = useState<number>(0)
  const [mobileMenuWidth, setMobileMenuWidth] = useState<number>(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const updateMenuMetrics = () => {
      const el = headerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      setMobileMenuTop(rect.bottom + 8)
      setMobileMenuWidth(rect.width)
    }
    updateMenuMetrics()
    window.addEventListener("resize", updateMenuMetrics)
    window.addEventListener("scroll", updateMenuMetrics, { passive: true })
    return () => {
      window.removeEventListener("resize", updateMenuMetrics)
      window.removeEventListener("scroll", updateMenuMetrics)
    }
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMobileMenuOpen])

  // Close community dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (communityRef.current && !communityRef.current.contains(event.target as Node)) {
        setIsCommunityOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-2 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-16px)] md:w-[min(68vw,820px)] max-w-[520px] md:max-w-[820px] transition-all duration-300 ${
          isScrolled ? "py-1.5 md:py-2" : "py-2.5 md:py-3"
        }`}
        style={{
          background: isScrolled
            ? "linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.2))"
            : "linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.15))",
          backdropFilter: isScrolled ? "saturate(200%) blur(40px)" : "saturate(200%) blur(35px)",
          WebkitBackdropFilter: isScrolled ? "saturate(200%) blur(40px)" : "saturate(200%) blur(35px)",
          border: isScrolled ? "1px solid rgba(0, 0, 0, 0.1)" : "1px solid rgba(0, 0, 0, 0.08)",
          borderRadius: "9999px",
          boxShadow: isScrolled
            ? "inset 0 1px 1px rgba(255, 255, 255, 0.3), inset 0 -1px 1px rgba(0, 0, 0, 0.05), 0 12px 32px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)"
            : "inset 0 1px 1px rgba(255, 255, 255, 0.25), inset 0 -1px 1px rgba(0, 0, 0, 0.03), 0 6px 16px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.04)",
        }}
      >
        <div className="max-w-[1100px] mx-auto px-5 md:px-9 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-1.5 md:gap-2 group">
            <Image
              src="/glimm-logo.png"
              alt="glimm"
              width={isScrolled ? 28 : 32}
              height={isScrolled ? 28 : 32}
              className="rounded-lg transition-transform group-hover:scale-110"
            />
            <span
              className={`font-semibold text-[#000000] transition-all ${
                isScrolled ? "text-lg md:text-xl" : "text-xl md:text-2xl"
              }`}
            >
              glimm
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-[#666666] hover:text-[#000000] font-medium text-sm transition-colors relative group"
            >
              How it works
              <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-gradient-to-r from-[#000000] to-[#333333] transition-all group-hover:w-full"></span>
            </button>
            <Link
              href="/changelog"
              className="text-[#666666] hover:text-[#000000] font-medium text-sm transition-colors relative group"
            >
              Changelog
              <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-gradient-to-r from-[#000000] to-[#333333] transition-all group-hover:w-full"></span>
            </Link>
            <div ref={communityRef} className="relative">
              <button
                onClick={() => setIsCommunityOpen(!isCommunityOpen)}
                className="text-[#666666] hover:text-[#000000] font-medium text-sm transition-colors relative group flex items-center gap-1"
              >
                Community
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${isCommunityOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isCommunityOpen && (
                <div
                  className="absolute top-full right-0 mt-2 py-2 px-1 min-w-[140px] rounded-xl"
                  style={{
                    background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.8))",
                    backdropFilter: "saturate(200%) blur(40px)",
                    WebkitBackdropFilter: "saturate(200%) blur(40px)",
                    border: "1px solid rgba(0, 0, 0, 0.1)",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)",
                  }}
                >
                  <Link
                    href="https://x.com/quseun"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 text-[#666666] hover:text-[#000000] hover:bg-black/5 rounded-lg font-medium text-sm transition-all"
                    onClick={() => setIsCommunityOpen(false)}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    X (Twitter)
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <button
            className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1 hover:bg-black/5 active:bg-black/10 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`w-5 h-0.5 bg-[#000000] rounded-full transition-all ${
                isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`w-5 h-0.5 bg-[#000000] rounded-full transition-all ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-5 h-0.5 bg-[#000000] rounded-full transition-all ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></span>
          </button>
        </div>
      </header>

      <div
        className={`md:hidden fixed z-40 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[520px] rounded-3xl overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          top: mobileMenuTop,
          width: mobileMenuWidth ? `${mobileMenuWidth}px` : undefined,
          background: "linear-gradient(to bottom, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.25))",
          backdropFilter: "saturate(200%) blur(40px)",
          WebkitBackdropFilter: "saturate(200%) blur(40px)",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.3), inset 0 -1px 1px rgba(0, 0, 0, 0.05), 0 12px 40px rgba(0, 0, 0, 0.14), 0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <nav className="p-4">
          <div className="space-y-1">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="block w-full text-left px-3 py-3 text-[#000000] hover:text-[#666666] hover:bg-black/5 rounded-lg font-medium transition-all"
            >
              How it works
            </button>
            <Link
              href="/changelog"
              className="block px-3 py-3 text-[#000000] hover:text-[#666666] hover:bg-black/5 rounded-lg font-medium transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Changelog
            </Link>
            <div className="pt-2 mt-2 border-t border-black/10">
              <span className="block px-3 py-2 text-xs text-[#999999] font-medium uppercase tracking-wide">
                Community
              </span>
              <Link
                href="https://x.com/quseun"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-3 text-[#000000] hover:text-[#666666] hover:bg-black/5 rounded-lg font-medium transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                X (Twitter)
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
