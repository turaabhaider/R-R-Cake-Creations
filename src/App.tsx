import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Heart,
  Cake,
  Cookie,
  Gift,
  PartyPopper,
  MapPin,
  Check,
  ZoomIn,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/19177957990";
const INSTAGRAM_URL = "https://www.instagram.com/rnrcakecreations/";

// --- Custom Brand & Social Icons ---
const BakeryLogo = ({ compact = false }: { compact?: boolean }) => (
  <a href="#home" className="flex items-center gap-3 group">
    <div className="w-10 h-10 rounded-full bg-[#F6E4E6] border border-[#C8A252]/60 flex items-center justify-center group-hover:border-[#C87D87] transition-colors">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#3B231A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M12 3c2.5 2.5 2.5 5 0 7.5-2.5-2.5-2.5-5 0-7.5z" stroke="#C8A252" />
        <path d="M5 13h14v7H5z" />
        <path d="M4 13c0-1.5 2-2.5 4-2.5s4 1 4 2.5c0-1.5 2-2.5 4-2.5s4 1 4 2.5" />
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span
        className={`font-heading font-bold tracking-wide text-[#3B231A] ${
          compact ? "text-base" : "text-lg sm:text-xl"
        }`}
      >
        R&amp;R <span className="text-[#C87D87] italic font-semibold">Cake</span>{" "}
        Creations
      </span>
      <span className="text-[9px] font-body uppercase tracking-[0.22em] text-[#7A5C50] mt-0.5">
        Queens Village Home Bakery
      </span>
    </div>
  </a>
);

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// --- Types ---
interface CreationPhoto {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface FaqItem {
  q: string;
  a: string;
}

// --- Data ---
const GALLERY_CATEGORIES = [
  "All",
  "Custom Cakes",
  "Birthday Cakes",
  "Wedding & Celebration Cakes",
  "Baby Shower Cakes",
  "Cupcakes",
  "Cookies",
  "Treat Boxes",
  "Chocolate-Covered Treats",
  "Holiday Specials",
];

const GALLERY_ITEMS: CreationPhoto[] = [
  {
    id: 1,
    title: "Celebration Tiered Cake Inspiration",
    category: "Custom Cakes",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Festive Birthday Cake Styling",
    category: "Birthday Cakes",
    image:
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Elegant Wedding & Milestone Cake",
    category: "Wedding & Celebration Cakes",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Soft Pastel Baby Shower Cake",
    category: "Baby Shower Cakes",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Hand-Piped Celebration Cupcakes",
    category: "Cupcakes",
    image:
      "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Decorated Sugar & Treat Cookies",
    category: "Cookies",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    title: "Assorted Celebration Treat Box",
    category: "Treat Boxes",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    title: "Chocolate-Dipped Confections",
    category: "Chocolate-Covered Treats",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    title: "Seasonal & Holiday Dessert Styling",
    category: "Holiday Specials",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=80",
  },
];

const CUSTOM_CAKE_INSPIRATION = [
  "Character-themed cakes (including Stitch & Sonic inspiration)",
  "Gaming-inspired cakes",
  "Floral and rosette designs",
  "Elegant drip cakes",
  "Red velvet and cream cheese-style cakes",
  "Novelty and personalized cakes (monster trucks & beverage-inspired designs)",
  "Celebration and milestone cakes",
];

const OTHER_TREATS = [
  {
    icon: Cookie,
    title: "Cupcakes",
    desc: "Beautifully decorated bites for every celebration.",
    image:
      "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Sparkles,
    title: "Cookies",
    desc: "Sweet treats made for sharing and gifting.",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Gift,
    title: "Treat Boxes",
    desc: "A collection of delicious surprises for your special moments.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Heart,
    title: "Chocolate-Covered Favorites",
    desc: "Featuring chocolate-covered Oreos, chocolate-covered rice crispy treats, and chocolate-covered wafers.",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Cake,
    title: "Seasonal Specials",
    desc: "Festive treats and special creations for holidays and memorable occasions.",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=800&q=80",
  },
];

const CELEBRATIONS = [
  "Birthdays",
  "Weddings",
  "Baby Showers",
  "Anniversaries",
  "Graduations",
  "Family Celebrations",
  "Christmas",
  "Hanukkah",
  "Other Special Occasions",
];

const ORDER_STEPS = [
  {
    step: "01",
    title: "Share Your Idea",
    desc: "Contact us through WhatsApp or Instagram. Tell us what you're celebrating and share your preferred cake or treat design.",
  },
  {
    step: "02",
    title: "Discuss the Details",
    desc: "Confirm the design, size, quantity, occasion, pricing, and requested date directly with the bakery.",
  },
  {
    step: "03",
    title: "Secure Your Order",
    desc: "A 25% non-refundable deposit is required to secure an order. Payment is accepted through Zelle or cash. Confirm payment instructions directly with the bakery.",
  },
  {
    step: "04",
    title: "Pickup or Delivery Arrangement",
    desc: "Orders are primarily arranged for local pickup in Queens Village. Uber drop-off may occasionally be available; confirm availability and arrangements before ordering.",
  },
];

const FAQS: FaqItem[] = [
  {
    q: "What types of desserts do you make?",
    a: "R&R Cake Creations specializes in custom cakes, cupcakes, cookies, treat boxes, and chocolate-covered treats.",
  },
  {
    q: "Can I request a custom cake design?",
    a: "Yes. Share your inspiration, preferred theme, and celebration details through WhatsApp or Instagram to discuss your custom order.",
  },
  {
    q: "What occasions do you make cakes for?",
    a: "Birthday parties, weddings, baby showers, holidays, and other special celebrations.",
  },
  {
    q: "How do I secure my order?",
    a: "A 25% non-refundable deposit is required. Zelle and cash are accepted.",
  },
  {
    q: "Where can I collect my order?",
    a: "Orders are primarily arranged for local pickup in Queens Village, NY 11429. Contact the bakery to coordinate pickup details.",
  },
  {
    q: "Do you offer delivery?",
    a: "Uber drop-off may occasionally be available. Please confirm availability and arrangements before placing your order.",
  },
  {
    q: "How do I get pricing?",
    a: "Contact the bakery with your preferred design, size, quantity, and occasion to discuss pricing.",
  },
];

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxPhoto, setLightboxPhoto] = useState<CreationPhoto | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredGallery =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Creations", href: "#creations" },
    { label: "Cakes & Treats", href: "#cakes-treats" },
    { label: "How to Order", href: "#how-to-order" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#3B231A] selection:bg-[#F6E4E6] selection:text-[#3B231A] overflow-x-clip">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#FAF6F0]/90 backdrop-blur-md border-[#EADAD4] py-3.5 shadow-sm"
            : "bg-[#FAF6F0]/75 backdrop-blur-sm border-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <div className="hidden sm:block">
            <BakeryLogo />
          </div>
          <div className="sm:hidden">
            <BakeryLogo compact />
          </div>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-xs font-medium uppercase tracking-[0.14em] text-[#5C3D31] hover:text-[#3B231A] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C87D87] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C87D87] hover:bg-[#A9626C] text-white font-body text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-full shadow-sm transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#C87D87] text-white font-body text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded-full"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Order</span>
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#3B231A] hover:text-[#C87D87] transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#FFFDF9] border-b border-[#EADAD4] overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-body text-sm uppercase tracking-[0.12em] text-[#3B231A] hover:text-[#C87D87] py-2 border-b border-[#EADAD4]/70"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-[#C87D87] text-white font-body text-xs font-semibold uppercase tracking-[0.14em] py-3.5 rounded-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-[88vh] flex items-center pt-24 pb-16 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0]/95 via-[#FAF6F0]/82 to-[#FAF6F0]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6F0] via-transparent to-[#FAF6F0]/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F6E4E6] border border-[#C8A252]/50 mb-4">
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3B231A]">
                Made with Love, Baked with Care.
              </span>
            </div>

            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#C87D87] mb-4 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Queens Village, Queens, NY</span>
            </p>

            <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-[#3B231A] mb-5">
              Sweet Moments.{" "}
              <span className="italic text-[#C87D87] font-semibold">
                Beautifully
              </span>{" "}
              Created.
            </h1>

            <p className="font-body text-base sm:text-lg text-[#5C3D31] leading-relaxed mb-8">
              Custom cakes, cupcakes, cookies, and handcrafted treats made to
              make your special moments even sweeter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#C87D87] hover:bg-[#A9626C] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 rounded-full shadow-md transition-all"
              >
                <span>Order Your Custom Cake</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#creations"
                className="inline-flex items-center justify-center gap-2 bg-[#FFFDF9]/90 hover:bg-[#F6E4E6] border border-[#C8A252]/60 text-[#3B231A] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 rounded-full transition-all"
              >
                Explore Our Creations
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. About R&R Cake Creations */}
      <section className="py-24 bg-[#F6E4E6]/60 border-y border-[#EADAD4]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#EADAD4] shadow-sm p-3"
          >
            <img
              src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1000&q=80"
              alt="Handcrafted cake from R&R Cake Creations in Queens Village"
              loading="lazy"
              className="w-full h-[430px] object-cover rounded-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Our Story
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2 leading-[1.08]">
              A Little Sweetness Behind Every Creation
            </h2>
            <div className="w-16 h-[2px] bg-[#C8A252] my-5" />
            <p className="font-body text-sm sm:text-base text-[#5C3D31] leading-relaxed">
              At R&amp;R Cake Creations, every dessert is made to bring a little
              extra joy to life's special moments. From personalized celebration
              cakes to beautifully decorated treats, each creation is inspired by
              your ideas and crafted for your occasion.
            </p>
            <p className="font-body text-sm sm:text-base text-[#5C3D31] leading-relaxed mt-4">
              Whether you're celebrating a birthday, wedding, baby shower,
              holiday, or simply making a sweet memory, we're here to help make
              it unforgettable—rooted in our Queens Village home bakery and
              inspired by Guyanese baking traditions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. Our Creations — Main Gallery */}
      <section id="creations" className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Creation Gallery
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2 leading-[1.06]">
              Made for Your Sweetest Celebrations
            </h2>
            <p className="font-body text-sm sm:text-base text-[#5C3D31] mt-3 leading-relaxed">
              Every design tells a story. Explore the possibilities and find
              inspiration for your next celebration.
            </p>
            <p className="font-body text-xs text-[#7A5C50] mt-2">
              * Representative bakery inspiration photography shown for visual
              preview.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`font-body text-xs px-4 py-2 rounded-full border transition-all ${
                  activeCategory === category
                    ? "bg-[#3B231A] border-[#3B231A] text-[#FAF6F0] font-semibold"
                    : "bg-[#FFFDF9] border-[#EADAD4] text-[#5C3D31] hover:border-[#C87D87]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Responsive Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setLightboxPhoto(item)}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#EADAD4] shadow-sm cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    idx % 2 === 0 ? "h-72" : "h-80"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B231A]/85 via-transparent to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFDF9]/90 border border-[#EADAD4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-[#3B231A]" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6E4E6]">
                    {item.category}
                  </span>
                  <h3 className="font-heading font-semibold text-xl text-white mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gallery Bottom CTA */}
          <div className="mt-14 p-8 rounded-2xl bg-[#F6E4E6] border border-[#C8A252]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#3B231A]">
                Have a Design in Mind?
              </h3>
              <p className="font-body text-sm text-[#5C3D31] mt-1">
                Share your ideas with us on WhatsApp and let's craft something
                special together.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#C87D87] hover:bg-[#A9626C] text-white font-body text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 rounded-full transition-all"
            >
              <span>Let's Create It</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 bg-[#3B231A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              aria-label="Close lightbox"
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-[#FFFDF9] text-[#3B231A] hover:text-[#C87D87]"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#EADAD4]"
            >
              <img
                src={lightboxPhoto.image}
                alt={lightboxPhoto.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-5">
                <span className="font-body text-[10px] font-semibold uppercase tracking-widest text-[#C87D87]">
                  {lightboxPhoto.category}
                </span>
                <p className="font-heading font-bold text-2xl text-[#3B231A]">
                  {lightboxPhoto.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Custom Cakes Section */}
      <section className="py-24 bg-[#FFFDF9] border-y border-[#EADAD4]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Custom Cake Studio
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2 leading-[1.06]">
              A Cake as Unique as Your Celebration
            </h2>
            <p className="font-body text-sm sm:text-base text-[#5C3D31] mt-4 leading-relaxed">
              Dream it, share it, and let us help bring your cake vision to
              life. From playful character designs to elegant floral finishes,
              custom creations are made around your celebration.
            </p>
            <p className="font-body text-xs text-[#7A5C50] mt-2">
              * Theme styles below represent design inspiration rather than
              guaranteed stock. Request a quote based on your design, size, and
              occasion.
            </p>

            <ul className="mt-6 space-y-2.5">
              {CUSTOM_CAKE_INSPIRATION.map((style) => (
                <li
                  key={style}
                  className="flex items-start gap-2.5 font-body text-sm text-[#3B231A]"
                >
                  <Check className="w-4 h-4 text-[#C8A252] shrink-0 mt-0.5" />
                  <span>{style}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C87D87] hover:bg-[#A9626C] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-full transition-all"
              >
                <span>Request a Custom Cake</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=800&q=80"
              alt="Custom celebration cake styling"
              loading="lazy"
              className="w-full h-72 object-cover rounded-2xl border border-[#EADAD4]"
            />
            <img
              src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80"
              alt="Elegant tiered cake design"
              loading="lazy"
              className="w-full h-72 object-cover rounded-2xl border border-[#EADAD4] mt-6"
            />
          </div>
        </div>
      </section>

      {/* 6. More Than Just Cakes */}
      <section id="cakes-treats" className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Handcrafted Treats
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2 leading-[1.06]">
              More Than Just Cakes
            </h2>
            <p className="font-body text-sm text-[#7A5C50] mt-2">
              * Availability of treats and seasonal specials is confirmed
              directly with the bakery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OTHER_TREATS.map((treat) => (
              <div
                key={treat.title}
                className="rounded-2xl bg-[#FFFDF9] border border-[#EADAD4] overflow-hidden flex flex-col shadow-sm hover:border-[#C87D87]/60 transition-all"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={treat.image}
                    alt={treat.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[#C87D87] mb-1.5">
                    <treat.icon className="w-4 h-4" />
                    <span className="font-body text-[10px] font-semibold uppercase tracking-widest">
                      Sweet Treat
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#3B231A]">
                    {treat.title}
                  </h3>
                  <p className="font-body text-sm text-[#5C3D31] mt-2 leading-relaxed flex-1">
                    {treat.desc}
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#C87D87] hover:text-[#3B231A]"
                  >
                    <span>Ask About This</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Celebrations We Make Sweeter */}
      <section className="py-24 bg-[#F6E4E6]/65 border-y border-[#EADAD4]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Special Moments
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2 leading-[1.06]">
              Every Occasion Deserves Something Sweet
            </h2>
            <p className="font-body text-sm sm:text-base text-[#5C3D31] mt-3 leading-relaxed">
              From life's biggest milestones to the little moments worth
              celebrating, there's always a reason for something special.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {CELEBRATIONS.map((occ) => (
              <div
                key={occ}
                className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#EADAD4] flex items-center gap-3.5 shadow-sm"
              >
                <div className="w-9 h-9 rounded-full bg-[#F6E4E6] border border-[#C8A252]/40 flex items-center justify-center shrink-0">
                  <PartyPopper className="w-4 h-4 text-[#C87D87]" />
                </div>
                <span className="font-heading font-semibold text-xl text-[#3B231A]">
                  {occ}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C87D87] hover:bg-[#A9626C] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-full transition-all"
            >
              <span>Plan Your Order</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 8. How to Order */}
      <section id="how-to-order" className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Simple Process
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2 leading-[1.06]">
              Your Sweet Order, Made Simple
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORDER_STEPS.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#EADAD4] shadow-sm flex flex-col"
              >
                <span className="w-10 h-10 rounded-full bg-[#F6E4E6] border border-[#C8A252] text-[#3B231A] font-body font-bold text-xs flex items-center justify-center mb-4">
                  {s.step}
                </span>
                <h3 className="font-heading font-bold text-2xl text-[#3B231A]">
                  {s.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#5C3D31] mt-2.5 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Order Policy & Important Information */}
      <section className="py-20 bg-[#FFFDF9] border-y border-[#EADAD4]">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <div className="rounded-2xl bg-[#FAF6F0] border border-[#C8A252]/50 p-7 sm:p-10">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Order &amp; Deposit Policy
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#3B231A] mt-1.5 mb-6">
              Good to Know Before Ordering
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 font-body text-sm text-[#3B231A]">
              {[
                "A 25% non-refundable deposit is required.",
                "Deposit payment is accepted through Zelle or cash.",
                "The remaining payment arrangements should be confirmed directly with the bakery.",
                "Orders must be discussed and confirmed before they are considered accepted.",
                "Pickup is primarily arranged in Queens Village, NY 11429.",
                "Uber drop-off may occasionally be available, subject to confirmation.",
              ].map((policy) => (
                <li
                  key={policy}
                  className="flex items-start gap-3 bg-[#FFFDF9] p-4 rounded-xl border border-[#EADAD4]"
                >
                  <Check className="w-4 h-4 text-[#C87D87] shrink-0 mt-0.5" />
                  <span>{policy}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Instagram Showcase */}
      <section className="py-24 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#C87D87]">
                <InstagramIcon className="w-4 h-4" />
                <span>@rnrcakecreations</span>
              </div>
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2">
                Follow the Sweetness
              </h2>
              <p className="font-body text-sm text-[#5C3D31] mt-2 max-w-xl">
                Discover recent creations, seasonal treats, and fresh inspiration
                on Instagram.
              </p>
              <p className="font-body text-xs text-[#7A5C50] mt-1">
                * Representative preview grid ready for real Instagram updates.
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#3B231A] hover:bg-[#5C3D31] text-[#FAF6F0] font-body text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 rounded-full transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#C8A252]" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_ITEMS.slice(0, 4).map((tile) => (
              <a
                key={tile.id}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-64 rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#EADAD4]"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B231A]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-4 right-4 font-body text-xs text-white">
                  {tile.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Contact & Ordering Section */}
      <section
        id="contact"
        className="py-24 bg-[#F6E4E6] border-y border-[#EADAD4]"
      >
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
            Order &amp; Connect
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-6xl text-[#3B231A] mt-2 leading-[1.05]">
            Let's Make Something Sweet!
          </h2>
          <p className="font-body text-sm sm:text-base text-[#5C3D31] mt-4 max-w-xl mx-auto leading-relaxed">
            Have a celebration coming up? Tell us what you're dreaming of, and
            let's create something special.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 text-left font-body">
            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#EADAD4]">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C87D87] block">
                WhatsApp
              </span>
              <span className="font-semibold text-[#3B231A] text-base mt-1 block">
                (917) 795-7990
              </span>
            </div>
            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#EADAD4]">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C87D87] block">
                Instagram
              </span>
              <span className="font-semibold text-[#3B231A] text-base mt-1 block">
                @rnrcakecreations
              </span>
            </div>
            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#EADAD4]">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C87D87] block">
                Location
              </span>
              <span className="font-semibold text-[#3B231A] text-base mt-1 block">
                Queens Village, Queens, NY 11429
              </span>
            </div>
          </div>

          <p className="font-body text-xs text-[#5C3D31] mt-6">
            Local pickup is primarily arranged in Queens Village. Ask about
            occasional Uber drop-off availability.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C87D87] hover:bg-[#A9626C] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-full shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message Us on WhatsApp</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFFDF9] hover:bg-[#FAF6F0] border border-[#3B231A]/30 text-[#3B231A] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-full transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#C87D87]" />
              <span>Visit Our Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* 12. FAQ Section */}
      <section className="py-24 bg-[#FAF6F0]">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D87]">
              Questions &amp; Answers
            </span>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#3B231A] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#FFFDF9] border border-[#EADAD4] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-xl text-[#3B231A] pr-4">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C87D87] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 font-body text-sm text-[#5C3D31] leading-relaxed border-t border-[#EADAD4]/70 pt-4">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-[#F6E4E6] border-t border-[#EADAD4] pt-16 pb-10 text-[#3B231A]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#EADAD4]">
            <div>
              <BakeryLogo />
              <p className="font-body text-xs text-[#5C3D31] leading-relaxed mt-4">
                Custom treats for life's sweetest moments.
              </p>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#3B231A] mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 font-body text-xs text-[#5C3D31]">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-[#C87D87] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#3B231A] mb-4">
                Connect With Us
              </h4>
              <ul className="space-y-2.5 font-body text-xs text-[#5C3D31]">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C87D87] transition-colors"
                  >
                    Instagram: @rnrcakecreations
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C87D87] transition-colors"
                  >
                    WhatsApp: (917) 795-7990
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#3B231A] mb-4">
                Location
              </h4>
              <p className="font-body text-xs text-[#5C3D31] leading-relaxed">
                Queens Village, Queens, NY 11429
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-[#5C3D31]">
            <p>&copy; 2026 R&amp;R Cake Creations. All rights reserved.</p>
            <p className="font-heading italic text-base text-[#3B231A]">
              Made with love. Shared with sweetness.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Contact Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp with R&R Cake Creations"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#C87D87] hover:bg-[#A9626C] text-white font-body text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export default App;