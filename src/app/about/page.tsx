"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Award, Compass, Heart, Activity } from "lucide-react";

const specialists = [
  {
    name: "Dr. Sun-Woo Hwang",
    role: "Clinical Director & Dermatologist",
    bio: "Graduated from Seoul National University (SNU) Medical School. Specialized in non-invasive laser treatments and skin barrier rejuvenation with over 15 years of experience in Gangnam.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300",
  },
  {
    name: "Aeri Shin",
    role: "Senior Clinical Aesthetician",
    bio: "Certified Korean Medical Skin Therapist. Specialist in Glass Skin hydration cocktails, manual facial sculpting, and organic aftercare therapies. Trained at luxury clinics in Cheongdam-dong.",
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300&h=300",
  },
];

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    caption: "Our Minimalist Treatment Suite",
  },
  {
    url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=600",
    caption: "Calming Consultation Room",
  },
  {
    url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600",
    caption: "Premium Skincare Formulations",
  },
  {
    url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600",
    caption: "Lounge & Reception Area",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* 1. Page Header */}
      <section className="relative pt-36 pb-20 bg-beige-soft/20 border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold-accent font-bold">
            Who We Are
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal">
            The Clinic Story
          </h1>
          <div className="w-12 h-px bg-gold-accent mx-auto" />
        </div>
      </section>

      {/* 2. Brand Story / Philosophy */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs uppercase tracking-widest text-gold-accent font-semibold font-sans">
              Cheongdam Skincare Standards
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal leading-tight max-w-xl">
              Where Ancient Korean Botanicals Meet Modern Dermatological Science
            </h2>
            <div className="w-12 h-px bg-gold-accent" />
            <p className="text-sm text-charcoal/70 leading-relaxed font-light font-sans">
              Founded in Seoul, Skinspa Korea was born out of a desire to bring Cheongdam-dong's exclusive clinical facial therapies to a global stage. We believe that skincare is not just about correcting imperfections, but about cultivating a deeply healthy skin barrier that glows naturally.
            </p>
            <p className="text-sm text-charcoal/70 leading-relaxed font-light font-sans">
              Our clinic utilizes customized serums infused with traditional ginseng and green tea, paired with medical-grade non-invasive lasers, microcurrents, and hydration technologies. We create a holistic experience designed to treat the skin and relax the mind.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800"
              alt="Skincare application"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-20 bg-ivory-bg border-t border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: Award,
                title: "Excellence",
                desc: "We bring South Korea's highly advanced clinical treatments and rigorous training standards directly to you.",
              },
              {
                icon: Compass,
                title: "Personalization",
                desc: "We perform full-scale barrier analysis before every session. No skin treatment is ever cookie-cutter.",
              },
              {
                icon: Heart,
                title: "Mindfulness",
                desc: "We combine medical efficacy with a peaceful, calm, and private aesthetic environment for ultimate relaxation.",
              },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white p-8 rounded-2xl border border-beige-soft/40 space-y-4"
              >
                <div className="w-10 h-10 rounded-full bg-beige-soft/30 flex items-center justify-center text-gold-accent">
                  <value.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg text-charcoal font-medium">
                  {value.title}
                </h3>
                <p className="text-xs text-charcoal/60 leading-relaxed font-light">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Meet The Experts */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">
              Certified Specialists
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide">
              Meet Our Experts
            </h2>
            <div className="w-12 h-px bg-gold-accent mx-auto" />
            <p className="text-xs text-charcoal/60 leading-relaxed font-light">
              Our clinical therapists undergo rigorous training in Seoul to stay on the absolute cutting-edge of skin safety and aesthetics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {specialists.map((spec, i) => (
              <motion.div
                key={spec.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-ivory-bg border border-beige-soft/30 rounded-2xl p-6 flex flex-col items-center text-center space-y-6 hover:shadow-lg transition-shadow"
              >
                <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-white shadow-md">
                  <Image
                    src={spec.image}
                    alt={spec.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl text-charcoal font-semibold">{spec.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-gold-accent font-medium font-sans block">{spec.role}</span>
                </div>
                <p className="text-xs text-charcoal/60 leading-relaxed font-light max-w-sm">
                  {spec.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Luxury Clinic Gallery */}
      <section className="py-24 bg-ivory-bg border-t border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">
              Inside Aura
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide">
              Clinic Gallery
            </h2>
            <div className="w-12 h-px bg-gold-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.caption}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md bg-white border border-beige-soft/35"
              >
                <Image
                  src={img.url}
                  alt={img.caption}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white text-xs font-sans tracking-widest uppercase font-medium">
                    {img.caption}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/gallery"
              className="inline-block px-8 py-3.5 bg-charcoal text-white hover:bg-gold-accent transition-colors rounded-full text-xs tracking-widest uppercase font-semibold"
            >
              Browse Full Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
