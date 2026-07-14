"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLoading } from "@/components/PageTransitionProvider";
const treatmentsList = [
  { name: "Hydrafacial", slug: "hydrafacial" },
  { name: "Acne Treatment", slug: "acne-treatment" },
  { name: "Glass Skin Facial", slug: "glass-skin-facial" },
  { name: "Chemical Peel", slug: "chemical-peel" },
  { name: "Pigmentation Treatment", slug: "pigmentation-treatment" },
  { name: "Anti Aging", slug: "anti-aging" },
  { name: "Laser Therapy", slug: "laser-therapy" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { isExiting } = useLoading();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Treatments", href: "/treatments", dropdown: true },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass-panel shadow-sm py-4"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
        initial={{ y: -40, opacity: 0 }}
        animate={isExiting ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
        transition={{
          duration: 1.0,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.0,
        }}
        style={{ willChange: "transform, opacity" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex flex-col items-center">
            <span className="font-serif text-2xl tracking-widest text-charcoal group-hover:text-gold-accent transition-colors duration-300">
              SKINSPA KOREA
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-gold-accent mt-0.5 font-sans">
              Aura Beauty Clinic
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <button className="flex items-center space-x-1 py-2 font-sans text-sm tracking-widest text-charcoal hover:text-gold-accent transition-colors duration-300 font-medium">
                    <span>{link.name}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        className="absolute left-1/2 -translate-x-1/2 top-full w-64 mt-2 bg-white/95 backdrop-blur-md shadow-lg border border-beige-soft/50 py-3 rounded-lg overflow-hidden z-50"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.2 }}
                      >
                        {treatmentsList.map((treatment) => (
                          <Link
                            key={treatment.slug}
                            href={`/treatments/${treatment.slug}`}
                            className="block px-6 py-2.5 text-xs text-charcoal tracking-wider hover:bg-beige-soft/40 hover:text-gold-accent transition-colors duration-200"
                          >
                            {treatment.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`py-2 font-sans text-sm tracking-widest text-charcoal hover:text-gold-accent transition-colors duration-300 font-medium ${
                    pathname === link.href ? "text-gold-accent border-b border-gold-accent/40" : ""
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* Right Action Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact?book=true"
              className="inline-block px-6 py-2.5 text-xs tracking-widest uppercase bg-charcoal text-white hover:bg-gold-accent hover:text-white transition-all duration-300 rounded-full font-medium"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-charcoal hover:text-gold-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Content Drawer */}
            <motion.div
              className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-ivory-bg border-l border-beige-soft z-50 px-8 py-20 flex flex-col justify-between lg:hidden shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            >
              {/* Menu Links */}
              <div className="flex flex-col space-y-6 overflow-y-auto max-h-[70vh] pr-2">
                {navLinks.map((link) =>
                  link.dropdown ? (
                    <div key={link.name} className="space-y-3">
                      <span className="text-xs uppercase tracking-widest text-gold-accent font-medium font-sans">
                        {link.name}
                      </span>
                      <div className="pl-4 flex flex-col space-y-3 border-l border-beige-soft">
                        {treatmentsList.map((treatment) => (
                          <Link
                            key={treatment.slug}
                            href={`/treatments/${treatment.slug}`}
                            className={`text-sm tracking-wider text-charcoal hover:text-gold-accent ${
                              pathname === `/treatments/${treatment.slug}` ? "text-gold-accent" : ""
                            }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {treatment.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-lg tracking-widest font-serif text-charcoal hover:text-gold-accent ${
                        pathname === link.href ? "text-gold-accent" : ""
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )
                )}
              </div>

              {/* Bottom Drawer Call to Action */}
              <div className="space-y-4 pt-6 border-t border-beige-soft">
                <Link
                  href="/contact?book=true"
                  className="block w-full text-center py-3 bg-charcoal text-white tracking-widest uppercase text-xs font-sans rounded-full hover:bg-gold-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Book Appointment
                </Link>
                <div className="text-center text-[10px] tracking-wider text-charcoal/50">
                  Mon - Sat: 10:00 AM - 8:00 PM
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
