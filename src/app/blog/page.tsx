"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Best Facial Treatments for Clarifying Active Acne",
    category: "Skin Guides",
    date: "June 24, 2026",
    readTime: "5 min read",
    desc: "Dealing with stubborn breakouts? Discover which non-invasive clinical extractions, blue light frequencies, and sebum peels work best to clear acne scars and active cysts.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    title: "Unlocking Cheongdam's Glow: The Ultimate Korean Skincare Routine",
    category: "Routine Tips",
    date: "May 18, 2026",
    readTime: "7 min read",
    desc: "Uncover the secret layering sequence of Seoul's skincare elite: from pH-balancing milks and fermented essences to double-hyaluronic sealing shields.",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 3,
    title: "5 Key Benefits of Getting a Medical Hydrafacial Monthly",
    category: "Treatments Guide",
    date: "April 30, 2026",
    readTime: "4 min read",
    desc: "Why clean wash is superior to manual scrub. Read how vortex suction extracts impurities while preserving healthy lipids for long-term dewy elasticity.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 4,
    title: "How to Repair Your Skin Barrier: Tips from Korean Dermatologists",
    category: "Barrier Recovery",
    date: "March 15, 2026",
    readTime: "6 min read",
    desc: "Redness, flaking, and stinging are signs of a compromised skin shield. Here is how specialized ceramides, panthenol, and pH management repair the skin.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 5,
    title: "Essential Summer Skincare Tips: Protect the Korean Glass Skin Glow",
    category: "Routine Tips",
    date: "February 04, 2026",
    readTime: "5 min read",
    desc: "Hot, humid climates cause excess sebum and UV spots. Learn how light botanical gels, cool face masks, and correct sunscreen formulations preserve glass skin.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600",
  },
];

export default function BlogPage() {
  return (
    <div className="w-full">
      {/* 1. Page Header */}
      <section className="relative pt-36 pb-20 bg-beige-soft/20 border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold-accent font-bold">
            Skin Philosophy
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal">
            The Aura Journal
          </h1>
          <div className="w-12 h-px bg-gold-accent mx-auto" />
          <p className="text-xs text-charcoal/60 leading-relaxed max-w-xl mx-auto font-light tracking-wide">
            Expert skincare advice, routine tutorials, and clinical treatment guides curated by our board-certified dermatologists in Seoul.
          </p>
        </div>
      </section>

      {/* 2. Blog Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Main Featured Article (Top Post) */}
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-12 bg-ivory-bg rounded-3xl overflow-hidden border border-beige-soft/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[300px]">
                <Image
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  fill
                  className="object-cover group-hover:scale-101 transition-transform duration-500"
                  priority
                />
              </div>
              <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-[10px] tracking-wider text-charcoal/50 uppercase font-medium">
                    <span className="text-gold-accent font-semibold">{blogPosts[0].category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {blogPosts[0].date}</span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-charcoal leading-tight group-hover:text-gold-accent transition-colors">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-xs text-charcoal/60 leading-relaxed font-light font-sans">
                    {blogPosts[0].desc}
                  </p>
                </div>
                <div className="pt-6 border-t border-beige-soft/40 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[10px] text-charcoal/50 font-medium"><Clock className="w-3.5 h-3.5 text-gold-accent" /> {blogPosts[0].readTime}</span>
                  <Link
                    href={`/blog#post-${blogPosts[0].id}`}
                    className="text-[10px] uppercase tracking-widest text-charcoal font-semibold hover:text-gold-accent flex items-center gap-1"
                  >
                    Read Guide <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Secondary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {blogPosts.slice(1).map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group flex flex-col justify-between bg-white border border-beige-soft/40 p-6 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-6">
                  {/* Image */}
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-light-grey">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-102 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  {/* Body */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-[9px] tracking-widest text-charcoal/50 uppercase font-medium">
                      <span className="text-gold-accent font-bold">{post.category}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="font-serif text-xl text-charcoal leading-snug group-hover:text-gold-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-charcoal/60 leading-relaxed font-light">
                      {post.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-light-grey flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[10px] text-charcoal/40 font-light"><Clock className="w-3.5 h-3.5 text-gold-accent" /> {post.readTime}</span>
                  <Link
                    href={`/blog#post-${post.id}`}
                    className="text-[10px] uppercase tracking-widest text-charcoal font-semibold hover:text-gold-accent flex items-center gap-1"
                  >
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
