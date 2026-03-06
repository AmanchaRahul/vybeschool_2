"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

export default function GlobalNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  // Smart hide/show on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      if (currentY > lastScrollY && currentY > 10) {
        setIsHidden(true)
      } else {
        setIsHidden(false)
      }
      setLastScrollY(currentY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/#mentorship", label: "LEARN AI" },
    { href: "/#customized-learning", label: "1:1 GUIDANCE" },
    { href: "/#footer", label: "ABOUT" },
  ]

  return (
    <>
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-6 transform transition-transform duration-200 ${isHidden ? "-translate-y-full" : "translate-y-0"
          } shadow-md backdrop-blur-md bg-opacity-90`}
        style={{ backgroundColor: "#FFD700" }}
      >
        <div className="flex items-center gap-6 md:gap-8">
          {/* Logo — non-clickable */}
          <div className="flex items-center select-none">
            <span className="text-2xl md:text-3xl font-black text-black">VYBE</span>
            <span
              className="ml-1 px-3 py-1 text-2xl md:text-3xl font-black border-4 border-black shadow-[4px_4px_0_0_#000]"
              style={{ backgroundColor: "#4285F4", color: "white" }}
            >
              SCHOOL
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6 text-lg text-black font-black">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:underline cursor-pointer">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Hire a Mentor CTA - Desktop */}
          <Link
            href="/hire-mentor"
            className="hidden md:block px-4 py-2 text-lg font-black border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all cursor-pointer"
            style={{ backgroundColor: "#000", color: "#FFD700" }}
          >
            HIRE A MENTOR
          </Link>

          <button
            onClick={toggleMobileMenu}
            className="md:hidden w-10 h-10 flex items-center justify-center border-2 border-black shadow-[2px_2px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] transition-all"
            style={{ backgroundColor: "#000" }}
            aria-label="Toggle mobile menu"
          >
            <Menu className="w-6 h-6 text-white" />
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-white">
          {/* Close button */}
          <button
            onClick={toggleMobileMenu}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border-2 border-black shadow-[2px_2px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] transition-all bg-white"
            aria-label="Close mobile menu"
          >
            <X className="w-6 h-6 text-black" />
          </button>

          {/* Centered menu content */}
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-2xl font-black text-black hover:underline py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/hire-mentor"
              className="mt-4 px-6 py-3 text-xl font-black border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all text-center cursor-pointer"
              style={{ backgroundColor: "#000", color: "#FFD700" }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              HIRE A MENTOR
            </Link>
          </div>
        </div>
      )}

      {/* Thick Black Divider */}
      <div className="h-1.25 bg-black leading-1"></div>
    </>
  )
}
