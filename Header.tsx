"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import Container from "./Container";
import MobileMenu from "./MobileMenu";
import { navigation } from "./Navigation";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
        }`}
      >
        <Container className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm border border-slate-100 transition hover:border-primary/30">
              <Image 
                src="/images/logo.png" 
                alt="Quadpack Solutions LLP Logo" 
                width={180} 
                height={55} 
                className="h-9 w-auto object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-semibold transition-colors duration-200 hover:text-primary ${
                  scrolled ? "text-slate-700" : "text-white drop-shadow-md"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden rounded-lg bg-primary px-6 py-2.5 font-semibold text-white transition-all duration-200 hover:bg-primary/90 shadow-md lg:inline-flex"
            >
              Get a Quote
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className={`rounded-lg p-2 lg:hidden hover:bg-slate-100 ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
              aria-label="Open Menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </Container>
      </header>
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
