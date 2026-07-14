"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const galleryData = [
  {
    id: 1,
    category: "Clinic Interior",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    title: "Vip Facial Suite",
    span: "row-span-2",
  },
  {
    id: 2,
    category: "Treatments",
    url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600",
    title: "Galvanic Roll Infusion",
    span: "row-span-1",
  },
  {
    id: 3,
    category: "Products",
    url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=600",
    title: "Organic Serum Display",
    span: "row-span-1",
  },
  {
    id: 4,
    category: "Before & After",
    url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600",
    title: "Hydration Radiance Result",
    span: "row-span-2",
  },
  {
    id: 5,
    category: "Clinic Interior",
    url: "/images/hero_skincare_clinic.png",
    title: "Aura Reception & Lobby",
    span: "row-span-2",
  },
  {
    id: 6,
    category: "Treatments",
    url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
    title: "Clinical Exfoliation Face",
    span: "row-span-1",
  },
  {
    id: 7,
    category: "Products",
    url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600",
    title: "Seoul Clinical Essences",
    span: "row-span-2",
  },
  {
    id: 8,
    category: "Before & After",
    url: "/images/skin_after.png",
    title: "Dewy Smooth Glass Skin",
    span: "row-span-1",
  },
];

const categories = ["All", "Clinic Interior", "Treatments", "Before & After", "Products"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All"
    ? galleryData
    : galleryData.filter((img) => img.category === activeCategory);

  return (
    <div className="w-full">
      {/* 1. Page Header */}
      <section className="relative pt-36 pb-20 bg-beige-soft/20 border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold-accent font-bold">
            Aesthetic Portfolio
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal">
            Aura Clinic Gallery
          </h1>
          <div className="w-12 h-px bg-gold-accent mx-auto" />
          <p className="text-xs text-charcoal/60 leading-relaxed max-w-xl mx-auto font-light tracking-wide">
            Explore our minimalist spaces, clinical skincare suites, signature treatments, and actual radiant skin transformation results.
          </p>
        </div>
      </section>

      {/* 2. Gallery Masonry Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Categories */}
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
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[200px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={img.id}
                  className={`group relative rounded-2xl overflow-hidden shadow-md bg-light-grey border border-beige-soft/20 ${img.span}`}
                >
                  <Image
                    src={img.url}
                    alt={img.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-gold-accent font-bold">
                      {img.category}
                    </span>
                    <h3 className="font-serif text-base text-white font-medium">
                      {img.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
