"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/821073217972"; // Official WhatsApp number

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Pulse ring animation */}
      <div className="absolute inset-0 rounded-full bg-gold-accent/20 animate-ping opacity-75" />
      
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-charcoal text-gold-accent hover:text-white rounded-full shadow-2xl border border-gold-accent/30 hover:bg-gold-accent hover:border-transparent transition-all duration-300 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      >
        <MessageCircle className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6" />
        
        {/* Floating hover tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-charcoal text-white text-[10px] uppercase font-sans tracking-widest px-3 py-1.5 rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md border border-gold-accent/20">
          Chat With Us
        </span>
      </motion.a>
    </div>
  );
}
