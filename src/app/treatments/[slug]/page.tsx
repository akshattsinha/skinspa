import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Clock, ShieldAlert, Sparkles, RefreshCw, Calendar } from "lucide-react";

// Full dictionary of detailed treatments details
const detailedTreatmentsData: Record<string, {
  title: string;
  category: string;
  price: string;
  duration: string;
  recovery: string;
  suitability: string;
  whoItIsFor: string;
  description: string;
  image: string;
  benefits: string[];
  procedure: { step: string; name: string; desc: string }[];
  faqs: { q: string; a: string }[];
}> = {
  "glass-skin-facial": {
    title: "Korean Glass Skin Facial",
    category: "Hydration & Glow",
    price: "$180",
    duration: "75 mins",
    recovery: "Zero (Instant Glow)",
    suitability: "All Skin Types, particularly Dry & Dull skin",
    whoItIsFor: "Anyone seeking a highly reflective, hydrated, plump, and poreless skin texture before events or as part of a regular maintenance routine.",
    description: "The ultimate Seoul aesthetic clinic experience. This treatment focuses on restoring deep, cellular hydration to the skin barrier. Using cold iontophoresis, high-concentration hyaluronic ampoules, and specialized manual sculpting techniques, we lock in moisture and calm minor inflammation to reveal the signature translucent 'mul-gwang' (water glow) skin.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1200",
    benefits: [
      "Deeply hydrates and plumps the epidermal layers",
      "Noticeably refines and tightens pore structure",
      "Calms redness, skin irritation, and heat sensitivity",
      "Creates an immediate reflective glass skin finish",
      "Increases absorption of home-care serums by up to 200%",
    ],
    procedure: [
      { step: "01", name: "Double Cleanse & Prep", desc: "A gentle Korean milk wash followed by an enzyme wash to remove surface impurities and prepare the skin barrier." },
      { step: "02", name: "Iontophoresis Infusion", desc: "Using a specialized galvanic roller to push active hyaluronic acid, glutathione, and peptides deep into the dermis." },
      { step: "03", name: "Cryo Cooling & Sculpt", desc: "A cold-probe cooling therapy (-5°C) to lock in nutrients, tighten pores, and soothe any surface flushing." },
      { step: "04", name: "Glow Shield Seal", desc: "Application of a custom model-mask (modeling rubber mask) followed by botanical oil sealants and sunscreen protection." },
    ],
    faqs: [
      { q: "How long does the glass skin effect last?", a: "An instant dewy glow is visible immediately and lasts 7-10 days. With regular sessions every 3-4 weeks, your skin barrier becomes progressively healthier, making the glow permanent." },
      { q: "Can I wear makeup immediately after the facial?", a: "We recommend letting the nourishing active serums absorb for at least 4-6 hours. If necessary, you can apply mineral makeup immediately." },
      { q: "Is there any peeling or redness?", a: "No. This is a non-invasive, purely nourishing treatment. It actually reduces redness and soothes irritated skin." },
    ]
  },
  "hydrafacial": {
    title: "Medical Hydrafacial",
    category: "Pore Cleansing & Exfoliation",
    price: "$150",
    duration: "60 mins",
    recovery: "Zero (Instant Refresh)",
    suitability: "All Skin Types, excellent for congested & oily skin",
    whoItIsFor: "People suffering from clogged pores, blackheads, sebum buildup, and overall dullness who need deep medical-grade exfoliation.",
    description: "Our signature multi-step Hydrafacial uses a specialized vortex vacuum tip to painlessy extract dirt, blackheads, and sebum from pores, while simultaneously infusing the clean skin with hydrating botanical antioxidants and peptides.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1200",
    benefits: [
      "Painlessly extracts blackheads, sebum, and whiteheads",
      "Gently exfoliates dead skin layers and refines texture",
      "Infuses antioxidant serums to fight environmental damage",
      "Improves skin tone brightness and glow",
      "Zero downtime, making it perfect for busy schedules",
    ],
    procedure: [
      { step: "01", name: "Vortex Exfoliation", desc: "Active serum exfoliates dead skin cells to reveal healthy new skin underneath." },
      { step: "02", name: "Acid Peel Prep", desc: "A gentle mix of salicylic and glycolic acids loosens deep dirt from pores without scaling." },
      { step: "03", name: "Vacuum Extraction", desc: "Painless suction pulls blackheads and cellular debris directly out of the pores." },
      { step: "04", name: "Antioxidant Infusion", desc: "Pore channels are saturated with intense hyaluronic acid, peptides, and botanical extracts." },
    ],
    faqs: [
      { q: "How often should I get a Hydrafacial?", a: "For optimal skin health, we recommend scheduling a session once every 4 weeks to keep pores clear and skin smooth." },
      { q: "Does the suction hurt?", a: "No. The suction feels like a cool paintbrush moving across your face. It is completely painless and relaxing." },
      { q: "Will my pores look smaller?", a: "Yes. By clearing out the dark sebum plugs that stretch pores, they appear visibly smaller and tighter." },
    ]
  },
  "acne-treatment": {
    title: "Acne Control Treatment",
    category: "Clarifying & Soothing",
    price: "$165",
    duration: "90 mins",
    recovery: "1-2 days of minor dryness",
    suitability: "Oily, Acne-Prone, and Inflamed Skin",
    whoItIsFor: "Individuals dealing with hormonal breakouts, cystic acne, blackheads, and redness who need clinical, targeted clarifying therapies.",
    description: "A highly scientific clinical facial aimed at calming active acne, sanitizing bacteria, and restoring the skin's moisture balance. We utilize high-frequency therapy, targeted blue LED light, and soothing botanical tea tree concentrates to clarify the skin without stripping its natural moisture.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1200",
    benefits: [
      "Sanitizes acne-causing bacteria deep in the pores",
      "Reduces painful inflammation and swelling quickly",
      "Controls excess sebum production for a matte, clean feel",
      "Fades post-inflammatory hyperpigmentation (acne scars)",
      "Strengthens the skin barrier to prevent future breakouts",
    ],
    procedure: [
      { step: "01", name: "Double Cleanse & Sebum Softening", desc: "Deep wash followed by steam and sebum-softening masks to open follicular blockages." },
      { step: "02", name: "Hygiene Extraction", desc: "Meticulous, clinical extraction of mature congestion using sterile medical tools." },
      { step: "03", name: "Blue LED & High Frequency", desc: "Application of high frequency ozone currents and blue light to destroy bacteria and soothe redness." },
      { step: "04", name: "Acne Mask & Barrier Infusion", desc: "A tea tree modeling clay mask to cool the face, followed by zinc and centella recovery serums." },
    ],
    faqs: [
      { q: "Is the extraction painful?", a: "Our clinical aestheticians are trained to extract congestion with minimal discomfort and zero skin tearing. You may feel a slight pinch, but it is highly tolerable." },
      { q: "Will I break out more after the facial?", a: "A temporary purging effect is normal as deep-seated impurities come to the surface, but this clears up quickly, leaving skin much cleaner." },
      { q: "How many sessions do I need?", a: "For active acne, we recommend a series of 4-6 treatments spaced 2 weeks apart, followed by monthly maintenance." },
    ]
  },
  "chemical-peel": {
    title: "Bespoke Chemical Peel",
    category: "Exfoliation & Resurfacing",
    price: "$130",
    duration: "45 mins",
    recovery: "3-5 days of light flaking",
    suitability: "Sun-Damaged, Textured, or Scarred Skin",
    whoItIsFor: "Those wanting to smooth rough textures, reduce fine expression lines, and fade stubborn sunspots or shallow acne scars.",
    description: "Our customized chemical peels use medical-grade alpha-hydroxy and beta-hydroxy acids (lactic, glycolic, salicylic) tailored to your skin's tolerance. By shedding the damaged outer layers of skin, we stimulate collagen production and reveal fresh, baby-smooth skin underneath.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200",
    benefits: [
      "Smooths away rough patches and bumps instantly",
      "Fades hyperpigmentation, melasma, and sunspots",
      "Reduces fine lines and shallow acne scars",
      "Stimulates long-term collagen synthesis",
      "Improves overall radiance and skin clarity",
    ],
    procedure: [
      { step: "01", name: "Degreasing & Prep", desc: "Thorough cleansing and application of an alcohol prep solution to ensure uniform peel penetration." },
      { step: "02", name: "Acid Peel Application", desc: "Precise layering of the selected chemical solution based on your specific skin concerns and sensitivity." },
      { step: "03", name: "Neutralization & Cool Down", desc: "Stopping the chemical reaction, followed by an immediate cold compress to soothe the skin." },
      { step: "04", name: "Barrier Recovery", desc: "Application of thick ceramides, soothing panthenol, and physical mineral SPF block." },
    ],
    faqs: [
      { q: "Does the peel hurt?", a: "You will feel a warm, tingling, or stinging sensation during the active minutes. We use hand fans to keep you comfortable. The sensation stops immediately upon neutralization." },
      { q: "How much peeling will I actually experience?", a: "Peeling ranges from mild flaking (like a light sunburn) to moderate peeling, depending on the strength of the custom peel. Our mild lactic peels have almost zero visible peeling." },
      { q: "What is the aftercare?", a: "You must avoid direct sun exposure, skipping scrubs or retinol, and apply moisturizer and sunscreen religiously for 7 days post-treatment." },
    ]
  },
  "pigmentation-treatment": {
    title: "Pigmentation & Brightening Therapy",
    category: "Tone Correction",
    price: "$175",
    duration: "75 mins",
    recovery: "Zero downtime",
    suitability: "Dull, Pigmented, or Sun-Damaged Skin",
    whoItIsFor: "Individuals seeking to reduce the appearance of melasma, age spots, freckles, dark circles, and general uneven skin tone.",
    description: "A specialized brightening program designed to suppress melanin synthesis and clarify skin tone. We utilize high-concentration Vitamin C iontophoresis, niacinamide infusions, and glutathione masking to illuminate dull complexions and fade stubborn discoloration.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1200",
    benefits: [
      "Visibly fades dark spots, freckles, and melasma",
      "Evens skin tone and restores a uniform color",
      "Suppresses future melanin production pathways",
      "Brightens tired, dull, and sallow skin tone",
      "Deeply hydrates and adds a fresh, healthy radiance",
    ],
    procedure: [
      { step: "01", name: "Brightening Cleanse", desc: "Enzyme cleanse to break down dead surface cells and optimize serum absorption." },
      { step: "02", name: "Vitamin C Iontophoresis", desc: "Using high-frequency galvanic current to push pure, stable L-ascorbic acid deep into the skin cells." },
      { step: "03", name: "Glutathione Mask & LED", desc: "A soothing sheet mask saturated in glutathione, paired with red LED light to stimulate healing." },
      { step: "04", name: "Tone-Correction Seal", desc: "Nourishing barrier creams containing niacinamide and licorice root extract." },
    ],
    faqs: [
      { q: "Can this completely cure melasma?", a: "Melasma is a chronic pigment condition. While our treatment can fade it significantly and keep it under control, continuous sun protection and home care are required to prevent it from returning." },
      { q: "Will this make my skin sensitive to the sun?", a: "Vitamin C is an antioxidant that protects skin, but the treatment gently exfoliates. You should always wear sunscreen (SPF 50) to protect the newly brightened skin." },
      { q: "How many sessions are recommended?", a: "A package of 6 sessions spaced 2 weeks apart is recommended for noticeable, long-lasting pigment reduction." },
    ]
  },
  "anti-aging": {
    title: "Anti-Aging & Firming Renewal",
    category: "Rejuvenation & Lifting",
    price: "$210",
    duration: "90 mins",
    recovery: "Zero (Immediate Tightening)",
    suitability: "Mature, Sagging, or Tired Skin",
    whoItIsFor: "Anyone noticed loss of elasticity, sagging cheek contours, fine expression lines, or deep wrinkles, who wants a non-surgical lifting solution.",
    description: "Our premium clinical anti-aging treatment. It combines targeted microcurrent muscle stimulation (acting like a workout for your facial muscles) with collagen-induction microneedling or ultrasound, followed by a dense peptide mask to firm, sculpt, and lift sagging skin.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200",
    benefits: [
      "Visibly lifts sagging jawlines, cheeks, and brows",
      "Stimulates long-term collagen and elastin synthesis",
      "Plumps deep wrinkles and smooths fine lines",
      "Improves blood circulation for a rosy, youthful complexion",
      "Zero downtime with instant lifting visual results",
    ],
    procedure: [
      { step: "01", name: "Peptide Double Cleanse", desc: "Cleansing using peptide-enriched milk to soften skin and begin the firming process." },
      { step: "02", name: "Microcurrent Sculpting", desc: "Low-voltage electrical currents stimulate facial muscles, contouring the jawline and lifting the cheeks." },
      { step: "03", name: "Ultrasound Infusion", desc: "High-frequency sound waves push anti-aging peptides and growth factors deep into dermal layers." },
      { step: "04", name: "Collagen Modeling Mask", desc: "A dense collagen-infused rubber mask to calm muscles, seal moisture, and plump lines." },
    ],
    faqs: [
      { q: "How does microcurrent work?", a: "Microcurrent uses low-grade electrical currents that mimic your body's natural currents. It stimulates cellular ATP production and gently contracts facial muscles, lifting and firming them." },
      { q: "Is the treatment painful?", a: "No. You may feel a slight metallic taste in your mouth or a light tingling sensation on your skin, but it is completely painless and safe." },
      { q: "How long do the lifting results last?", a: "The instant lifting effect lasts 5-7 days. Regular treatments cumulative tone the facial muscles, keeping your face sculpted permanently." },
    ]
  },
  "laser-therapy": {
    title: "Laser Skin Resurfacing",
    category: "Rejuvenation & Scar Repair",
    price: "$250",
    duration: "60 mins",
    recovery: "2-3 days of slight redness",
    suitability: "Acne-Scarred, Textured, or Sun-Damaged Skin",
    whoItIsFor: "Clients wanting to repair deep acne scars, reduce severe texture roughness, minimize large pores, and restructure skin layers.",
    description: "A clinical laser resurfacing therapy using non-ablative fractionated technology. The laser creates microscopic heat zones in the deeper dermis, stimulating the body's natural wound-healing response to generate a brand new collagen network, smoothing scars and textures.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1200",
    benefits: [
      "Significantly smooths pitted acne scars and blemishes",
      "Reduces the appearance of enlarged pore channels",
      "Rebuilds the underlying collagen framework of the skin",
      "Softens deep wrinkles and fine lines",
      "Restores dynamic skin thickness and elasticity",
    ],
    procedure: [
      { step: "01", name: "Numbing & Cleanse", desc: "Applying a mild topical numbing cream for 20 minutes to ensure a completely comfortable session." },
      { step: "02", name: "Laser Resurfacing Scan", desc: "Precise pass of the fractionated laser across targeted areas of scars or texturing." },
      { step: "03", name: "Cryo Soothing Calm", desc: "Cold air cooling and application of a soothing centella asiatica mask to cool down the skin." },
      { step: "04", name: "EGF Repair Seal", desc: "Applying medical-grade Epidermal Growth Factors (EGF) and thick recovery balms." },
    ],
    faqs: [
      { q: "Does the laser treatment hurt?", a: "With our topical numbing cream, the sensation is reduced to a light, warm prickly feeling. Most clients describe it as completely tolerable." },
      { q: "What does the skin look like afterward?", a: "Your skin will look slightly pink or sunburned for 24-48 hours. Minor flaking or tiny dry spots may occur as the old skin cells shed." },
      { q: "How many laser sessions do I need?", a: "For scar revision, a package of 3-5 sessions scheduled 4 weeks apart yields the best structural improvements." },
    ]
  }
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function TreatmentDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const treatment = detailedTreatmentsData[slug];

  if (!treatment) {
    notFound();
  }

  return (
    <div className="w-full">
      {/* 1. Hero banner */}
      <section className="relative h-[60vh] w-full flex items-end bg-charcoal overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={treatment.image}
            alt={treatment.title}
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-16 text-white w-full">
          <div className="max-w-3xl space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold-accent font-bold block">
              {treatment.category}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white/95 leading-tight">
              {treatment.title}
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Overview & Details Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-charcoal">Treatment Overview</h2>
              <div className="w-12 h-px bg-gold-accent" />
              <p className="text-sm text-charcoal/70 leading-relaxed font-light font-sans">
                {treatment.description}
              </p>
            </div>

            {/* Benefits Checklist */}
            <div className="space-y-6 bg-ivory-bg p-8 rounded-2xl border border-beige-soft/30">
              <h3 className="font-serif text-2xl text-charcoal">Key Benefits</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {treatment.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-xs text-charcoal/80">
                    <Check className="w-4 h-4 text-gold-accent shrink-0 pt-0.5" />
                    <span className="font-light leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Procedure steps */}
            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-charcoal">Step-by-Step Procedure</h3>
                <p className="text-xs text-charcoal/50 font-light">What to expect during your facial treatment session.</p>
              </div>

              <div className="relative border-l border-beige-soft pl-6 ml-4 space-y-8">
                {treatment.procedure.map((step) => (
                  <div key={step.step} className="relative">
                    {/* Circle icon */}
                    <div className="absolute -left-[37px] top-0 w-6 h-6 rounded-full bg-white border border-gold-accent flex items-center justify-center text-[9px] font-sans font-bold text-gold-accent">
                      {step.step}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-base text-charcoal font-medium">{step.name}</h4>
                      <p className="text-xs text-charcoal/50 leading-relaxed font-light">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Specs & Booking Panel */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass-panel p-8 rounded-2xl border border-beige-soft space-y-6 sticky top-28">
              <div className="flex justify-between items-center pb-4 border-b border-beige-soft">
                <span className="text-xs text-charcoal/50 uppercase tracking-widest">Price</span>
                <span className="font-serif text-2xl text-gold-accent font-semibold">{treatment.price}</span>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3 items-start text-xs">
                  <Clock className="w-4 h-4 text-gold-accent shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-charcoal/50 font-light">Duration:</span>
                    <p className="text-charcoal font-medium">{treatment.duration}</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-xs">
                  <RefreshCw className="w-4 h-4 text-gold-accent shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-charcoal/50 font-light">Recovery Time:</span>
                    <p className="text-charcoal font-medium">{treatment.recovery}</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-xs">
                  <Sparkles className="w-4 h-4 text-gold-accent shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-charcoal/50 font-light">Suitable For:</span>
                    <p className="text-charcoal font-medium">{treatment.suitability}</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-xs pt-4 border-t border-beige-soft/30">
                  <ShieldAlert className="w-4 h-4 text-gold-accent shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-charcoal/50 font-light">Recommended Skin Type:</span>
                    <p className="text-charcoal/70 leading-relaxed font-light text-[11px]">{treatment.whoItIsFor}</p>
                  </div>
                </div>
              </div>

              <Link
                href={`/contact?book=true&treatment=${slug}`}
                className="w-full py-3 bg-charcoal hover:bg-gold-accent text-white uppercase text-xs tracking-widest font-semibold rounded-full flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Calendar className="w-3.5 h-3.5" /> Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Frequently Asked Questions */}
      <section className="py-24 bg-ivory-bg border-t border-beige-soft/30">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-accent font-bold">FAQ</span>
            <h2 className="font-serif text-3xl text-charcoal">Common Questions</h2>
            <div className="w-12 h-px bg-gold-accent mx-auto" />
          </div>

          <div className="space-y-6">
            {treatment.faqs.map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-beige-soft/30 space-y-2 shadow-sm">
                <h4 className="font-serif text-base text-charcoal font-semibold">{faq.q}</h4>
                <p className="text-xs text-charcoal/60 leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
