"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  Droplets,
  ShieldCheck,
  Sun,
  Layers,
  Hourglass,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { useLoading } from "@/components/PageTransitionProvider";

// Testimonials data
const testimonials = [
  {
    name: "Ji-Young Park",
    role: "Glass Skin Facial client",
    review:
      "Skinspa Korea completely transformed my complexion. The customized glass skin treatment left my skin incredibly radiant, hydrated, and glowing for weeks. The level of care and technology is unmatched.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    name: "Clara Vance",
    role: "Hydrafacial & Acne client",
    review:
      "The clinic's aesthetic is calm and beautiful. Their skin analysis was detailed, and the treatment plan was custom-tailored for my sensitive skin. My acne scars are virtually gone. Truly life-changing!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    name: "Min-Jun Kim",
    role: "Anti-Aging Renew client",
    review:
      "I was skeptical about facial clinics, but Skinspa's professional staff and modern Korean medical tech proved me wrong. My skin feels firmer, refreshed, and has a healthy glow. High-end service throughout.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
  },
];

// Featured Treatments list
const featuredTreatments = [
  {
    title: "Hydrafacial",
    icon: Droplets,
    description: "Deep cleansing, exfoliation, and intense hydration utilizing vacuum technology and vitamin serums.",
    slug: "hydrafacial",
  },
  {
    title: "Korean Glass Skin Facial",
    icon: Sparkles,
    description: "Bespoke treatment using hydrating ampoules and cold therapies to achieve the signature dewy, smooth glass complexion.",
    slug: "glass-skin-facial",
  },
  {
    title: "Acne Treatment",
    icon: ShieldCheck,
    description: "Anti-inflammatory blue light, customized chemical peels, and soothing mask systems to clarify congested pores.",
    slug: "acne-treatment",
  },
  {
    title: "Skin Brightening",
    icon: Sun,
    description: "High-concentration Vitamin C infusion and pigmentation-targeting technology to fade dark spots and uneven tone.",
    slug: "pigmentation-treatment",
  },
  {
    title: "Chemical Peel",
    icon: Layers,
    description: "Gentle acid resurfacing to shed dead skin cells, refine textures, and stimulate cellular turnover.",
    slug: "chemical-peel",
  },
  {
    title: "Anti-Aging Therapy",
    icon: Hourglass,
    description: "Collagen-induction therapy, microcurrent toning, and peptide boosts to smooth lines and restore firm skin elasticity.",
    slug: "anti-aging",
  },
];

// Why choose us items
const chooseUsReasons = [
  { title: "Certified Skin Experts", desc: "Our board-certified aestheticians are trained in Seoul's top dermatological practices." },
  { title: "Korean Technology", desc: "We utilize advanced medical-grade skincare devices imported directly from Seoul." },
  { title: "Personalized Skin Analysis", desc: "A detailed multispectral scan of your skin barrier to customize your exact treatment plan." },
  { title: "Safe & Hygienic Treatments", desc: "Strict medical sanitization standards and hypoallergenic organic skincare products." },
  { title: "Visible Results", desc: "Targeted active serums that yield notices, radiant improvements after your first session." },
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const { isExiting } = useLoading();

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <section className="relative h-[95vh] w-full flex items-center justify-center bg-charcoal overflow-hidden">
        {/* Cinematic Backdrop with Parallax Reveal */}
        <div className="absolute inset-0 z-0 select-none w-full h-full">
          <motion.div
            initial={{ scale: 1.08, opacity: 0 }}
            animate={isExiting ? { scale: 1.05, opacity: 0.6 } : { scale: 1.08, opacity: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.0,
            }}
            className="w-full h-full relative"
            style={{ willChange: "transform, opacity" }}
          >
            <Image
              src="/images/hero_skincare_clinic.png"
              alt="Luxury Korean skincare clinic interior"
              fill
              sizes="100vw"
              className="object-cover mix-blend-luminosity"
              priority
            />
          </motion.div>
          {/* Subtle dark-to-light gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent z-1" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-charcoal/20 z-1" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center text-white mt-16">
          <div className="space-y-6">
            {/* Subtitle */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={isExiting ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{
                duration: 1.0,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.05,
              }}
              style={{ willChange: "transform, opacity" }}
              className="text-[11px] uppercase tracking-[0.4em] text-gold-accent font-semibold block font-sans"
            >
              Seoul's Skincare Secret • Premium Aesthetics
            </motion.span>

            {/* Headline (Fades in first after navbar) */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={isExiting ? { opacity: 0.95, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1,
              }}
              style={{ willChange: "transform, opacity" }}
              className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-wide leading-tight max-w-4xl mx-auto text-white/95"
            >
              Reveal Your <br />
              <span className="font-serif italic text-gold-accent">Best Skin</span>
            </motion.h1>

            {/* Subheading (Appears 100ms later) */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isExiting ? { opacity: 0.7, y: 0 } : { opacity: 0, y: 15 }}
              transition={{
                duration: 1.0,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2,
              }}
              style={{ willChange: "transform, opacity" }}
              className="font-sans text-sm md:text-base text-white/70 max-w-2xl mx-auto font-light leading-relaxed tracking-wider"
            >
              Advanced Korean skincare treatments designed to restore healthy, radiant, and youthful dewy glass skin.
            </motion.p>

            {/* Buttons (Slide upward with subtle fade) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isExiting ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{
                duration: 1.0,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.3,
              }}
              style={{ willChange: "transform, opacity" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
            >
              <Link
                href="/contact?book=true"
                className="px-8 py-3.5 bg-gold-accent text-white uppercase text-xs tracking-widest font-semibold hover:bg-white hover:text-charcoal transition-all duration-300 rounded-full shadow-lg"
              >
                Book Appointment
              </Link>
              <Link
                href="/treatments"
                className="px-8 py-3.5 border border-white/20 text-white uppercase text-xs tracking-widest hover:border-white hover:bg-white/5 transition-all duration-300 rounded-full"
              >
                Explore Treatments
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 opacity-70">
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/60">Scroll</span>
          <div className="w-px h-8 bg-gold-accent/40 animate-pulse" />
        </div>
      </section>

      {/* 2. Statistics Section */}
      <section className="py-16 bg-white border-b border-beige-soft/60 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
            {[
              { val: "5000+", label: "Happy Clients" },
              { val: "98%", label: "Client Satisfaction" },
              { val: "Certified", label: "Skin Experts" },
              { val: "Seoul Tech", label: "Premium Devices" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="space-y-1.5"
              >
                <div className="font-serif text-3xl md:text-4xl text-charcoal font-medium">
                  {stat.val}
                </div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-gold-accent font-semibold font-sans">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Treatments */}
      <section className="py-24 bg-ivory-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">
              Tailored Face & Skin Care
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide">
              Featured Treatments
            </h2>
            <div className="w-12 h-px bg-gold-accent mx-auto" />
            <p className="text-xs text-charcoal/60 leading-relaxed font-light tracking-wide">
              Restore your natural complexion using bespoke dermatological techniques formulated for high efficacy and relaxation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTreatments.map((treatment, i) => (
              <motion.div
                key={treatment.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="group relative bg-white border border-beige-soft/40 p-8 rounded-2xl hover:shadow-xl hover:border-gold-accent/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-beige-soft/30 flex items-center justify-center text-gold-accent group-hover:bg-gold-accent group-hover:text-white transition-colors duration-300">
                    <treatment.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-charcoal group-hover:text-gold-accent transition-colors duration-300">
                    {treatment.title}
                  </h3>
                  <p className="text-xs text-charcoal/60 leading-relaxed font-light">
                    {treatment.description}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-light-grey flex items-center justify-between">
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    className="text-[10px] uppercase tracking-widest text-charcoal font-semibold hover:text-gold-accent flex items-center gap-1 group-hover:translate-x-1 transition-all"
                  >
                    Learn More <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/treatments"
              className="inline-block border-b border-charcoal hover:border-gold-accent text-xs tracking-widest uppercase text-charcoal hover:text-gold-accent font-semibold pb-1 transition-colors"
            >
              View All Treatments
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-24 bg-white border-t border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">
              Elevating Clinical Standards
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide max-w-md">
              A Symphony of Luxury & Korean Dermatology
            </h2>
            <div className="w-12 h-px bg-gold-accent" />
            <p className="text-xs text-charcoal/60 leading-relaxed font-light tracking-wide max-w-lg">
              Skinspa Korea is built on Seoul's advanced skincare ethos. We merge clinical grade, non-invasive technology with deeply relaxing rituals to reveal healthy skin that glows from within.
            </p>
            <div className="pt-4">
              <Link
                href="/about"
                className="px-6 py-3 border border-charcoal/10 rounded-full hover:border-gold-accent hover:bg-gold-accent hover:text-white transition-all text-xs tracking-widest uppercase text-charcoal font-semibold"
              >
                Our Story
              </Link>
            </div>
          </motion.div>

          <div className="space-y-4">
            {chooseUsReasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 bg-ivory-bg p-5 rounded-xl border border-beige-soft/20 group hover:border-gold-accent/10 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <div className="text-gold-accent shrink-0 pt-0.5">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-base text-charcoal font-medium group-hover:text-gold-accent transition-colors">
                    {reason.title}
                  </h4>
                  <p className="text-xs text-charcoal/50 leading-relaxed font-light">
                    {reason.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Before & After */}
      <section className="py-24 bg-ivory-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">
              Real Transformation Results
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide">
              The Glass Skin Journey
            </h2>
            <div className="w-12 h-px bg-gold-accent" />
            <p className="text-xs text-charcoal/60 leading-relaxed font-light tracking-wide max-w-lg">
              Interact with the slider to see micro-level skin texture improvements. Our multi-step hydration and laser barrier restoration treatments visibly reduce redness, tighten pores, and restore a dewy glow.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-2 border-gold-accent pl-4 space-y-1">
                <span className="text-lg font-serif text-charcoal font-medium">94%</span>
                <p className="text-[10px] uppercase tracking-wider text-charcoal/50 font-light">
                  Reduced Pore Size
                </p>
              </div>
              <div className="border-l-2 border-gold-accent pl-4 space-y-1">
                <span className="text-lg font-serif text-charcoal font-medium">97%</span>
                <p className="text-[10px] uppercase tracking-wider text-charcoal/50 font-light">
                  Enhanced Hydration
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-xs text-charcoal hover:text-gold-accent font-semibold tracking-widest uppercase border-b border-charcoal/30 hover:border-gold-accent pb-0.5 transition-all"
              >
                Browse Results Gallery <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      {/* 6. Our Process */}
      <section className="py-24 bg-white border-t border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-20 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">
              Bespoke Skincare Path
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide">
              The Aura Process
            </h2>
            <div className="w-12 h-px bg-gold-accent mx-auto" />
            <p className="text-xs text-charcoal/60 leading-relaxed font-light tracking-wide">
              Every skin journey is curated, starting with scientific scanning and concluding with protective glow-locking therapies.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-beige-soft -translate-y-1/2 hidden lg:block z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
              {[
                { step: "01", name: "Consultation", desc: "Private consultation to understand skin habits, concerns, and clinical history." },
                { step: "02", name: "Skin Analysis", desc: "Scientific multispectral scan analyzing deep hydration, sebum, and melanin levels." },
                { step: "03", name: "Bespoke Treatment", desc: "Custom facial cocktail merging double-cleanse, laser, and serum infusions." },
                { step: "04", name: "Glow & Aftercare", desc: "Cold barrier mask sealing nutrients, followed by a personalized home care regimen guide." },
              ].map((stepObj, i) => (
                <motion.div
                  key={stepObj.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="bg-ivory-bg lg:bg-white border border-beige-soft/30 lg:border-transparent p-6 lg:p-4 rounded-2xl flex flex-col items-center text-center space-y-4 hover:shadow-lg lg:hover:shadow-none transition-shadow"
                >
                  <div className="w-12 h-12 rounded-full bg-beige-soft flex items-center justify-center text-charcoal font-serif font-semibold text-sm border-2 border-white shadow-md relative z-10">
                    {stepObj.step}
                  </div>
                  <h3 className="font-serif text-lg font-medium text-charcoal">
                    {stepObj.name}
                  </h3>
                  <p className="text-xs text-charcoal/50 leading-relaxed font-light max-w-[220px]">
                    {stepObj.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials */}
      <section className="py-24 bg-ivory-bg overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">
              Shared Experiences
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide">
              Client Testimonials
            </h2>
            <div className="w-12 h-px bg-gold-accent mx-auto" />
          </div>

          <div className="relative w-full max-w-3xl min-h-[300px] flex items-center justify-center">
            {testimonials.map((test, index) => (
              <motion.div
                key={test.name}
                className={`absolute w-full flex flex-col items-center text-center space-y-6 px-6 ${
                  index === currentTestimonial ? "relative z-10 block" : "pointer-events-none hidden"
                }`}
                initial={{ opacity: 0, x: 50 }}
                animate={index === currentTestimonial ? { opacity: 1, x: 0 } : {}}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                {/* 5 Stars */}
                <div className="flex space-x-1 justify-center text-gold-accent">
                  {Array.from({ length: test.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-gold-accent text-gold-accent" />
                  ))}
                </div>

                <p className="font-serif text-lg md:text-xl lg:text-2xl text-charcoal/80 leading-relaxed italic max-w-2xl">
                  "{test.review}"
                </p>

                <div className="flex items-center gap-4 pt-2">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold-accent/20">
                    <Image
                      src={test.avatar}
                      alt={test.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-sm font-semibold text-charcoal">{test.name}</h4>
                    <span className="text-[10px] uppercase tracking-wider text-charcoal/40 font-light font-sans">{test.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex space-x-4 mt-10">
            <button
              onClick={prevTestimonial}
              className="p-3 border border-charcoal/10 hover:border-gold-accent rounded-full text-charcoal hover:text-gold-accent transition-colors bg-white shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-3 border border-charcoal/10 hover:border-gold-accent rounded-full text-charcoal hover:text-gold-accent transition-colors bg-white shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. Book Appointment CTA Banner */}
      <section className="relative py-28 bg-charcoal text-white text-center overflow-hidden">
        {/* Abstract blur design */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-accent/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 space-y-8">
          <span className="text-[11px] uppercase tracking-[0.4em] text-gold-accent font-semibold block">
            Begin Your Glow Today
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide leading-tight text-white/90">
            Your Skin Deserves <br />
            <span className="italic text-gold-accent">Professional Care</span>
          </h2>
          <p className="text-xs md:text-sm text-white/60 leading-relaxed font-light tracking-wide max-w-xl mx-auto">
            Book a personalized consultation with our Korean skincare experts and discover custom treatments formulated specifically for your skin's unique needs.
          </p>
          <div className="pt-4">
            <Link
              href="/contact?book=true"
              className="inline-block px-10 py-4 bg-gold-accent text-white hover:bg-white hover:text-charcoal uppercase text-xs tracking-widest font-semibold rounded-full shadow-lg transition-all duration-300"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
