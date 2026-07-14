"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Clock, MessageSquare, Check, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

function ContactPageContent() {
  const searchParams = useSearchParams();
  
  // State variables for form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "",
    date: "",
    time: "",
    notes: "",
  });
  
  const [isSuccess, setIsSuccess] = useState(false);

  // Auto-populate treatment from URL search query
  useEffect(() => {
    const queryTreatment = searchParams.get("treatment");
    if (queryTreatment) {
      setFormData((prev) => ({ ...prev, treatment: queryTreatment }));
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Perform appointment booking submit logic (mocked)
    setIsSuccess(true);
    
    // Trigger celebratory gold confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#C8A96A", "#EFE8E2", "#2E2E2E"],
    });

    // Reset form after a delay
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        treatment: "",
        date: "",
        time: "",
        notes: "",
      });
      setIsSuccess(false);
    }, 6000);
  };

  const instagramPosts = [
    "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=150&h=150",
    "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=150&h=150",
    "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=150&h=150",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=150&h=150",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=150&h=150",
    "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150&h=150",
  ];

  return (
    <div className="w-full">
      {/* 1. Page Header */}
      <section className="relative pt-36 pb-20 bg-beige-soft/20 border-b border-beige-soft/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold-accent font-bold">
            Connect With Us
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal">
            Book Appointment
          </h1>
          <div className="w-12 h-px bg-gold-accent mx-auto" />
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Booking Form Card */}
          <div className="lg:col-span-7 bg-ivory-bg border border-beige-soft/40 p-8 md:p-12 rounded-3xl relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  onSubmit={handleFormSubmit}
                  className="space-y-6"
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="space-y-2 mb-4">
                    <h2 className="font-serif text-2xl text-charcoal">Request Consultation</h2>
                    <p className="text-xs text-charcoal/50 font-light font-sans">
                      Fill out the fields below and our clinical secretary will contact you to finalize details.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-charcoal/60 font-semibold font-sans">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Dr. Ji-Won Song"
                        className="w-full bg-white border border-beige-soft rounded-lg px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-gold-accent transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-charcoal/60 font-semibold font-sans">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@email.com"
                        className="w-full bg-white border border-beige-soft rounded-lg px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-gold-accent transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-charcoal/60 font-semibold font-sans">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+82 10-7321-7972"
                        className="w-full bg-white border border-beige-soft rounded-lg px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-gold-accent transition-colors"
                      />
                    </div>

                    {/* Treatment selection */}
                    <div className="space-y-1.5">
                      <label htmlFor="treatment" className="text-[10px] uppercase tracking-widest text-charcoal/60 font-semibold font-sans">Treatment Choice</label>
                      <select
                        id="treatment"
                        name="treatment"
                        required
                        value={formData.treatment}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-beige-soft rounded-lg px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-gold-accent transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select Treatment</option>
                        <option value="glass-skin-facial">Korean Glass Skin Facial</option>
                        <option value="hydrafacial">Medical Hydrafacial</option>
                        <option value="acne-treatment">Acne Control Treatment</option>
                        <option value="pigmentation-treatment">Pigmentation & Brightening</option>
                        <option value="anti-aging">Anti-Aging & Firming</option>
                        <option value="chemical-peel">Bespoke Chemical Peel</option>
                        <option value="laser-therapy">Laser Skin Resurfacing</option>
                        <option value="skin-analysis">Skin Multispectral Analysis</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Date */}
                    <div className="space-y-1.5">
                      <label htmlFor="date" className="text-[10px] uppercase tracking-widest text-charcoal/60 font-semibold font-sans">Preferred Date</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-beige-soft rounded-lg px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-gold-accent transition-colors"
                      />
                    </div>

                    {/* Time */}
                    <div className="space-y-1.5">
                      <label htmlFor="time" className="text-[10px] uppercase tracking-widest text-charcoal/60 font-semibold font-sans">Preferred Time</label>
                      <select
                        id="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-beige-soft rounded-lg px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-gold-accent transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select Hour</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:30">11:30 AM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="14:30">2:30 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:30">5:30 PM</option>
                        <option value="19:00">7:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1.5">
                    <label htmlFor="notes" className="text-[10px] uppercase tracking-widest text-charcoal/60 font-semibold font-sans">Notes / Skin Concerns</label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Share details about your skin type, allergies, or issues..."
                      className="w-full bg-white border border-beige-soft rounded-lg px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-gold-accent transition-colors resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-charcoal hover:bg-gold-accent text-white uppercase text-xs tracking-widest font-semibold rounded-lg transition-colors shadow-md mt-4"
                  >
                    Send Booking Request
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  className="flex flex-col items-center justify-center text-center space-y-6 py-20"
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 rounded-full bg-gold-accent/15 border-2 border-gold-accent flex items-center justify-center text-gold-accent">
                    <Check className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-serif text-3xl text-charcoal">Booking Request Sent</h2>
                    <span className="text-xs uppercase tracking-widest text-gold-accent font-semibold flex items-center justify-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Luxury Awaits You
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/60 max-w-sm leading-relaxed font-light font-sans">
                    Thank you, <span className="font-semibold">{formData.name}</span>. Our clinical secretary in Seoul will review your request for the <span className="font-semibold text-gold-accent">{formData.treatment.replace("-", " ")}</span> on <span className="font-semibold">{formData.date}</span> at <span className="font-semibold">{formData.time}</span> and call/email you within 2 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Details & Map */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Info Cards */}
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-charcoal">Clinic Information</h2>
              <div className="w-12 h-px bg-gold-accent" />
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <MapPin className="w-4 h-4 text-gold-accent shrink-0 pt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase tracking-widest text-charcoal/50 font-sans font-bold">Address</h4>
                    <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                      Gangnam-daero, Seocho-gu, Seoul, South Korea
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Clock className="w-4 h-4 text-gold-accent shrink-0 pt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase tracking-widest text-charcoal/50 font-sans font-bold">Hours</h4>
                    <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                      Mon - Fri: 10:00 AM - 8:00 PM <br />
                      Saturday: 10:00 AM - 5:00 PM <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Phone className="w-4 h-4 text-gold-accent shrink-0 pt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase tracking-widest text-charcoal/50 font-sans font-bold">Telephone</h4>
                    <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                      +82 10-7321-7972 (Gangnam Branch)
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Mail className="w-4 h-4 text-gold-accent shrink-0 pt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase tracking-widest text-charcoal/50 font-sans font-bold">Email</h4>
                    <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                      info@skinspakorea.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Svg Luxury Map Mockup */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest text-charcoal/50 font-sans font-bold">Gangnam Location Map</h3>
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-beige-soft/50 shadow-md bg-ivory-bg flex items-center justify-center">
                {/* Styled minimalist SVG map of Gangnam district */}
                <svg viewBox="0 0 400 300" className="w-full h-full text-charcoal/10 font-sans font-light select-none">
                  {/* Grid Lines */}
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#EFE8E2" strokeWidth="1" />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="#EFE8E2" strokeWidth="1" />
                  <line x1="150" y1="0" x2="150" y2="300" stroke="#EFE8E2" strokeWidth="1" />
                  <line x1="280" y1="0" x2="280" y2="300" stroke="#EFE8E2" strokeWidth="1" />
                  
                  {/* River Han */}
                  <path d="M 0 50 Q 200 80 400 30" fill="none" stroke="#EFE8E2" strokeWidth="20" opacity="0.6" />
                  <text x="30" y="45" fontSize="8" fill="#C8A96A" letterSpacing="2">HAN RIVER</text>
                  
                  {/* Roads */}
                  <line x1="150" y1="0" x2="150" y2="300" stroke="#2E2E2E" strokeWidth="4" opacity="0.15" />
                  <text x="110" y="160" transform="rotate(-90 110 160)" fontSize="7" fill="#2E2E2E" opacity="0.4" letterSpacing="1">GANGNAM-DAERO</text>
                  <line x1="0" y1="180" x2="400" y2="180" stroke="#2E2E2E" strokeWidth="4" opacity="0.15" />
                  <text x="210" y="174" fontSize="7" fill="#2E2E2E" opacity="0.4" letterSpacing="1">TEHERAN-RO</text>
                  
                  {/* Gangnam Station Junction */}
                  <circle cx="150" cy="180" r="10" fill="none" stroke="#EFE8E2" strokeWidth="2" />
                  <circle cx="150" cy="180" r="4" fill="#2E2E2E" opacity="0.15" />
                  <text x="165" y="184" fontSize="8" fill="#2E2E2E" fontWeight="bold" opacity="0.5">Gangnam Stn</text>
                  
                  {/* Sinsa Station */}
                  <circle cx="150" cy="100" r="4" fill="#2E2E2E" opacity="0.15" />
                  <text x="165" y="104" fontSize="7" fill="#2E2E2E" opacity="0.5">Sinsa Stn</text>

                  {/* Clinic Spot */}
                  <g transform="translate(150, 140)">
                    {/* Animated gold pulses */}
                    <circle cx="0" cy="0" r="14" fill="#C8A96A" opacity="0.15" className="animate-ping" />
                    <circle cx="0" cy="0" r="6" fill="#C8A96A" />
                    <path d="M 0 -2 L 3 -10 L -3 -10 Z" fill="#C8A96A" />
                    <circle cx="0" cy="-10" r="3" fill="#C8A96A" />
                  </g>
                  <text x="165" y="144" fontSize="9" fill="#C8A96A" fontWeight="bold" letterSpacing="1">SKINSPA KOREA</text>
                </svg>
              </div>
            </div>

            {/* WhatsApp Link */}
            <div className="p-6 bg-beige-soft/30 rounded-2xl border border-beige-soft/50 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-charcoal/50 font-sans font-bold">Fast Inquiries</span>
                <h4 className="text-xs text-charcoal font-semibold">Prefer WhatsApp Messaging?</h4>
              </div>
              <a
                href="https://wa.me/821073217972"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-charcoal hover:bg-gold-accent text-white hover:text-white uppercase text-[9px] tracking-widest font-semibold rounded-full flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5" /> Chat Now
              </a>
            </div>

            {/* Instagram Grid Feed */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[10px] uppercase tracking-widest text-charcoal/50 font-sans font-bold">Instagram Feed</h3>
                <a
                  href="https://www.instagram.com/skinspa_korea/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase tracking-widest text-gold-accent font-semibold hover:underline"
                >
                  @skinspa_korea
                </a>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {instagramPosts.map((url, index) => (
                  <a
                    key={index}
                    href="https://www.instagram.com/skinspa_korea/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative aspect-square rounded-lg overflow-hidden border border-beige-soft/30 shadow-sm bg-light-grey group block"
                  >
                    <img
                      src={url}
                      alt={`Instagram post ${index + 1}`}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-white">
                      <span className="text-[9px] tracking-widest uppercase">View</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="pt-40 pb-20 text-center text-xs tracking-widest text-charcoal/50 uppercase font-sans">
        Loading booking portal...
      </div>
    }>
      <ContactPageContent />
    </Suspense>
  );
}
