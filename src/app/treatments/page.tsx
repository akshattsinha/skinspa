"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Sparkles, Clock, Check, ArrowRight } from "lucide-react";

// Full treatments list with categories, durations, and details
export const treatmentsData = [
  {
    title: "Glass Skin Facial",
    slug: "glass-skin-facial",
    category: "Hydration",
    duration: "75 mins",
    desc: "Achieve Seoul's signature skin signature: poreless, highly reflective, translucent, dewy glass complexion using cold iontophoresis and custom botanical ampoules.",
    benefits: ["Extreme dewy hydration", "Tightened pore structure", "Reduced minor redness"],
    price: "$180",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Hydrafacial",
    slug: "hydrafacial",
    category: "Cleansing",
    duration: "60 mins",
    desc: "A medical-grade vacuum exfoliation and deep infusion system to extract blackheads, cleanse pores, and wash skin with pure hyaluronic acid and vitamins.",
    benefits: ["Unclogged pore extraction", "Instant smooth texture", "Intense hydration flush"],
    price: "$150",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Acne Control Treatment",
    slug: "acne-treatment",
    category: "Clarifying",
    duration: "90 mins",
    desc: "Anti-inflammatory blue light, sebum-balancing peels, and double-soothing mask treatments designed specifically to calm active breakouts and recover compromised skin barriers.",
    benefits: ["Cleared active breakouts", "Redness and swelling relief", "Prevent acne scarring"],
    price: "$165",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Pigmentation & Brightening",
    slug: "pigmentation-treatment",
    category: "Tone Correction",
    duration: "75 mins",
    desc: "Vitamin C deep iontophoresis, high-efficiency botanical brightening formulas, and light skin micro-peels designed to fade dark circles, sunspots, and hyperpigmentation.",
    benefits: ["Faded dark pigmentation", "Evened skin color tone", "Brightened healthy glow"],
    price: "$175",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Anti-Aging & Firming Therapy",
    slug: "anti-aging",
    category: "Rejuvenation",
    duration: "90 mins",
    desc: "Microcurrent muscle lifting, collagen-induction therapy, and concentrated multi-peptide serum sheets to restructure mature skin, firming jawlines and smoothing forehead wrinkles.",
    benefits: ["Smoothed lines and wrinkles", "Lifted sagging cheek contours", "Boosted collagen density"],
    price: "$210",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Custom Chemical Peel",
    slug: "chemical-peel",
    category: "Exfoliation",
    duration: "45 mins",
    desc: "Lactic, glycolic, or salicylic acid peels customized to gently shed damaged dead skin layers, promoting rapid cell turnover and revealing a soft baby-skin surface underneath.",
    benefits: ["Resurfaced skin texture", "Accelerated cell turnover", "Faded fine expression lines"],
    price: "$130",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Laser Skin Resurfacing",
    slug: "laser-therapy",
    category: "Rejuvenation",
    duration: "60 mins",
    desc: "Non-invasive laser therapy targeting deep dermal cells to repair scars, refine severe skin texture anomalies, and stimulate intense collagen regeneration.",
    benefits: ["Repaired skin acne scars", "Refined texture surface", "Durable collagen foundation"],
    price: "$250",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600",
  },
];

const categories = ["All", "Hydration", "Cleansing", "Clarifying", "Tone Correction", "Rejuvenation", "Exfoliation"];

export default function TreatmentsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTreatments = activeCategory === "All"
    ? treatmentsData
    : treatmentsData.filter((t) => t.category === activeCategory);

  return (
    <div className="w-full">
      {/* 1. Page Header */}
      <section className="relative pt-36 pb-20 bg-beige-soft/20 border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold-accent font-bold">
            Clinic Menu
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal">
            Advanced Skin Treatments
          </h1>
          <div className="w-12 h-px bg-gold-accent mx-auto" />
          <p className="text-xs text-charcoal/60 leading-relaxed max-w-xl mx-auto font-light tracking-wide">
            Our facial therapies combine non-invasive medical technology with luxury Korean rituals, customized to reveal a healthy, radiant glass complexion.
          </p>
        </div>
      </section>

      {/* 2. Filter Navigation & Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-16 border-b border-beige-soft pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs tracking-wider uppercase font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-charcoal text-white shadow-sm"
                    : "bg-light-grey text-charcoal/60 hover:bg-beige-soft/35 hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredTreatments.map((treatment) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={treatment.slug}
                  className="group bg-ivory-bg rounded-2xl overflow-hidden border border-beige-soft/30 hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row h-full"
                >
                  {/* Card Image */}
                  <div className="relative w-full md:w-[40%] aspect-[4/3] md:aspect-auto min-h-[220px]">
                    <img
                      src={treatment.image}
                      alt={treatment.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] tracking-widest text-gold-accent uppercase font-bold border border-gold-accent/10">
                      {treatment.category}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-[10px] tracking-wider text-charcoal/45 font-medium">
                          <Clock className="w-3.5 h-3.5 mr-1 text-gold-accent" />
                          <span>{treatment.duration}</span>
                        </div>
                        <span className="font-serif text-lg text-gold-accent font-semibold">
                          {treatment.price}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl text-charcoal group-hover:text-gold-accent transition-colors">
                        {treatment.title}
                      </h3>
                      <p className="text-xs text-charcoal/60 leading-relaxed font-light">
                        {treatment.desc}
                      </p>

                      {/* Benefits Checklist */}
                      <ul className="space-y-1.5 pt-2">
                        {treatment.benefits.map((b) => (
                          <li key={b} className="flex items-center gap-2 text-[11px] text-charcoal/70">
                            <Check className="w-3.5 h-3.5 text-gold-accent shrink-0" />
                            <span className="font-light">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-beige-soft/30 flex items-center justify-between">
                      <Link
                        href={`/treatments/${treatment.slug}`}
                        className="text-[10px] uppercase tracking-widest text-charcoal font-semibold group-hover:text-gold-accent flex items-center gap-1"
                      >
                        Explore Treatment <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href={`/contact?book=true&treatment=${treatment.slug}`}
                        className="px-4 py-1.5 bg-charcoal text-white hover:bg-gold-accent text-[9px] uppercase tracking-widest font-semibold rounded-full transition-colors"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. Call to Action Banner */}
      <section className="bg-charcoal text-white py-24 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-accent/10 rounded-full blur-[90px]" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl text-white/95">
            Unsure Which Treatment Fits Your Skin?
          </h2>
          <p className="text-xs text-white/60 leading-relaxed font-light tracking-wide max-w-md mx-auto">
            Book a comprehensive Skin Analysis session. Our specialists will perform a digital scan to design your customized skincare routine.
          </p>
          <div className="pt-4">
            <Link
              href="/contact?book=true&treatment=skin-analysis"
              className="inline-block px-8 py-3.5 bg-gold-accent text-white hover:bg-white hover:text-charcoal uppercase text-xs tracking-widest font-semibold rounded-full transition-colors duration-300"
            >
              Book Analysis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
