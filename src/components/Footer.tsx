"use client";

import Link from "next/link";
import { useState } from "react";
import { Instagram, Mail, Phone, MapPin, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-charcoal text-white/90 pt-20 pb-12 border-t border-charcoal/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Clinic Info */}
        <div className="space-y-6">
          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-2xl tracking-widest text-white group-hover:text-gold-accent transition-colors duration-300">
              SKINSPA KOREA
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-gold-accent mt-0.5 font-sans">
              Aura Beauty Clinic
            </span>
          </Link>
          <p className="text-xs text-white/60 leading-relaxed font-light tracking-wide max-w-sm">
            Experience the pinnacle of advanced Korean skincare. Our bespoke, medical-grade treatments restore radiant, healthy, and youthful glass skin.
          </p>
          <div className="flex space-x-4 pt-2">
            <a
              href="https://www.instagram.com/skinspa_korea/"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-accent hover:text-gold-accent transition-colors duration-300 text-white/80"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="tel:+82-10-7321-7972"
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-accent hover:text-gold-accent transition-colors duration-300 text-white/80"
              aria-label="Phone"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="mailto:info@skinspakorea.com"
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-accent hover:text-gold-accent transition-colors duration-300 text-white/80"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-gold-accent font-sans text-xs tracking-[0.2em] uppercase font-semibold mb-6">
            Explore
          </h3>
          <ul className="space-y-3">
            {[
              { name: "Home", href: "/" },
              { name: "About Clinic", href: "/about" },
              { name: "Skincare treatments", href: "/treatments" },
              { name: "Before & After Gallery", href: "/gallery" },
              { name: "Skin Philosophy Blog", href: "/blog" },
              { name: "Contact & Appointments", href: "/contact" },
            ].map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-xs text-white/60 hover:text-gold-accent hover:pl-1 transition-all duration-300 font-light tracking-wider"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Featured Treatments */}
        <div>
          <h3 className="text-gold-accent font-sans text-xs tracking-[0.2em] uppercase font-semibold mb-6">
            Treatments
          </h3>
          <ul className="space-y-3">
            {[
              { name: "Glass Skin Facial", href: "/treatments/glass-skin-facial" },
              { name: "Hydrafacial", href: "/treatments/hydrafacial" },
              { name: "Acne Control Therapy", href: "/treatments/acne-treatment" },
              { name: "Anti-Aging Renewal", href: "/treatments/anti-aging" },
              { name: "Custom Chemical Peels", href: "/treatments/chemical-peel" },
              { name: "Laser Deep Skin Therapy", href: "/treatments/laser-therapy" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-xs text-white/60 hover:text-gold-accent hover:pl-1 transition-all duration-300 font-light tracking-wider"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours & Newsletter */}
        <div className="space-y-6">
          <div>
            <h3 className="text-gold-accent font-sans text-xs tracking-[0.2em] uppercase font-semibold mb-4">
              Aura Newsletter
            </h3>
            <p className="text-xs text-white/60 mb-4 font-light tracking-wider leading-relaxed">
              Subscribe to receive luxury skincare tips, expert advice, and priority booking alerts.
            </p>
            <form onSubmit={handleSubscribe} className="flex relative">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-xs tracking-wider text-white placeholder-white/35 focus:outline-none focus:border-gold-accent/70 transition-colors pr-10"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 rounded-full bg-white/10 hover:bg-gold-accent text-white transition-all duration-300 flex items-center justify-center"
                aria-label="Subscribe"
              >
                {isSubmitted ? <Check className="w-3.5 h-3.5 text-green-400" /> : <span className="text-[10px] tracking-widest uppercase">Go</span>}
              </button>
            </form>
          </div>

          <div className="pt-2">
            <h4 className="text-white/80 font-sans text-xs font-medium tracking-widest uppercase mb-2">
              Business Hours
            </h4>
            <div className="text-[11px] text-white/50 tracking-wider space-y-1 font-light">
              <div>Mon - Fri: 10:00 AM - 8:00 PM</div>
              <div>Saturday: 10:00 AM - 5:00 PM</div>
              <div>Sunday: Closed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-[10px] tracking-widest uppercase font-light">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <span>&copy; {new Date().getFullYear()} Skinspa Korea. All Rights Reserved.</span>
          <Link href="/privacy" className="hover:text-gold-accent transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-gold-accent transition-colors">
            Terms of Service
          </Link>
        </div>
        <div className="flex items-center space-x-1">
          <MapPin className="w-3 h-3 text-gold-accent" />
          <span>Gangnam-daero, Seocho-gu, Seoul, South Korea</span>
        </div>
      </div>
    </footer>
  );
}
