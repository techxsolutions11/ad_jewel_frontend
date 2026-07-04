import React, { useState, useEffect, useRef, useMemo } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Check,
  Camera,
  IndianRupee,
  Image as ImageIcon,
  Calendar,
  Upload,
  Wand2,
  Download,
  UserSquare2,
  Film,
  BookOpen,
  ArrowUpRight,
  Palette,
  X,
  Menu,
  Loader2,
  Timer,
  Gem,
} from "lucide-react";

const cn = (...classes: (string | undefined | null | false)[]) =>
  classes.filter(Boolean).join(" ");

const images = {
  beforeRing: "/src/assets/images/before-ring.jpg",
  afterRing: "/src/assets/images/after-ring.jpg",
  beforeNecklace: "/src/assets/images/before-necklace.jpg",
  afterNecklace: "/src/assets/images/after-necklace.jpg",
  beforeEarrings: "/src/assets/images/before-earrings.jpg",
  afterEarrings: "/src/assets/images/after-earrings.jpg",
};

function formatINR(v: number) {
  return `₹${Math.round(v).toLocaleString("en-IN")}`;
}

function FacetMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 9L12 2L20 9L12 22L4 9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M4 9H20M8.5 9L12 2M8.5 9L12 22M15.5 9L12 2M15.5 9L12 22"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}

const jewelryItems = [
  {
    beforeImg: images.beforeRing,
    afterImg: images.afterRing,
    oldName: "Diamond Ring",
    oldDesc: "Raw phone photo of ring on a table",
    aiName: "Solitaire Ring in Studio Lighting",
    aiDesc:
      "Brilliant cut solitaire diamond ring showcased on a premium display, highlighting maximum sparkle and clarity.",
  },
  {
    beforeImg: images.beforeNecklace,
    afterImg: images.afterNecklace,
    oldName: "Gold Necklace",
    oldDesc: "Necklace held in hand against plain wall",
    aiName: "24K Gold Bridal Necklace on Model",
    aiDesc:
      "Intricately crafted traditional bridal necklace elegantly draped on a lifelike AI model. Perfect for catalogues.",
  },
  {
    beforeImg: images.beforeEarrings,
    afterImg: images.afterEarrings,
    oldName: "Pearl Earrings",
    oldDesc: "Simple photo of earrings on white paper",
    aiName: "Cultured Pearl Drop Earrings",
    aiDesc:
      "Lustrous pearl drop earrings presented against a luxurious backdrop, ready for premium Instagram reels and ads.",
  },
];

function JewelCompareCard({
  item,
  index,
}: {
  item: (typeof jewelryItems)[0];
  index: number;
}) {
  const [pos, setPos] = useState(55);
  const wrapRef = useRef<HTMLDivElement>(null);

  const setFromClientX = (clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  };

  return (
    <motion.div
      className="group h-full flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: "easeOut" }}
    >
      <div className="relative rounded-[1.75rem] sm:rounded-[2rem] border border-border/50 bg-card/40 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:border-primary/40 transition-all duration-500 overflow-hidden flex flex-col h-full">
        <FacetMark className="absolute -top-2 -right-2 h-9 w-9 text-primary/25 rotate-12 pointer-events-none z-10 hidden sm:block" />

        <div
          ref={wrapRef}
          className="relative aspect-[4/5] bg-muted/20 select-none touch-none cursor-ew-resize overflow-hidden"
          onPointerDown={(e) => {
            (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
            setFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 0) return;
            setFromClientX(e.clientX);
          }}
        >
          <img
            src={item.afterImg}
            alt="AI enhanced"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={item.beforeImg}
              alt="Original photo"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover grayscale-[15%] contrast-[0.95]"
            />
          </div>

          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white/90 shadow-[0_0_15px_rgba(0,0,0,0.6)] z-20 cursor-ew-resize"
            style={{ left: `${pos}%` }}
            aria-hidden="true"
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2">
              <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-primary/20 hover:scale-110 transition-transform">
                <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full gradient-gold text-primary-foreground flex items-center justify-center text-sm font-black">
                  ↔
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-3 flex justify-center z-20 sm:hidden pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-[0.2em]">
              Drag to compare
            </span>
          </div>

          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 text-white text-[10px] font-black uppercase tracking-[0.25em] backdrop-blur-md shadow-sm border border-white/10">
              Before
            </span>
          </div>
          <div className="absolute top-4 right-4 z-20 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full gradient-gold text-primary-foreground text-[10px] font-black uppercase tracking-[0.25em] shadow-lg shadow-primary/30">
              After • AI
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between relative">
          <div className="absolute inset-0 bg-gradient-to-b from-background/5 to-background/40 pointer-events-none" />
          <div className="grid gap-3 sm:gap-4 relative z-10">
            <div className="rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm p-4 transition-colors group-hover:bg-background/80">
              <div className="text-[10px] font-black uppercase tracking-[0.22em] text-destructive mb-1.5">
                Before (Your Phone)
              </div>
              <div className="text-sm font-black text-muted-foreground line-through decoration-destructive/40">
                {item.oldName}
              </div>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-sm p-4 shadow-inner">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-7 w-7 rounded-xl gradient-gold text-primary-foreground flex items-center justify-center shadow-md shadow-primary/20 shrink-0">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-primary">
                  TechX AI Studio
                </div>
              </div>
              <div className="text-base font-black text-foreground font-serif">
                {item.aiName}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-medium text-muted-foreground leading-relaxed">
                {item.aiDesc}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Landing() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.title = "TechX AI Jewel – AI Marketing Studio for Jewellers";
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [formData, setFormData] = useState({
    owner_name: "",
    business_name: "",
    mobile: "",
    email: "",
    city: "",
    monthly_expences: "",
    is_demo: true,
    discount: true,
  });

  const [budget, setBudget] = useState(3000);
  const prevBudgetRef = useRef(budget);
  const [displayBudget, setDisplayBudget] = useState(budget);

  useEffect(() => {
    const from = prevBudgetRef.current;
    const to = budget;
    prevBudgetRef.current = budget;

    const duration = 450;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayBudget(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [budget]);

  const trackFillPct = useMemo(() => ((budget - 1000) / 9000) * 100, [budget]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL;
      const payload = {
        ...formData,
        monthly_expences: Number(formData.monthly_expences),
        expected_monthly_budget: budget,
      };

      await axios.post(`${API_URL}/v1/inquiry/jewel/submit`, payload);

      Swal.fire({
        title: "Application Received!",
        text: "Your inquiry has been submitted successfully. Our team will contact you shortly.",
        icon: "success",
        confirmButtonColor: "hsl(var(--primary))",
        background: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
        customClass: {
          popup:
            "rounded-3xl border border-border shadow-2xl backdrop-blur-xl bg-background/90",
        },
      });

      setFormData({
        owner_name: "",
        business_name: "",
        mobile: "",
        email: "",
        city: "",
        monthly_expences: "",
        is_demo: true,
        discount: true,
      });
      setBudget(3000);
    } catch (error: any) {
      Swal.fire({
        title: "Oops...",
        text:
          error.response?.data?.message ||
          "Failed to submit inquiry. Please try again.",
        icon: "error",
        confirmButtonColor: "hsl(var(--destructive))",
        background: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
        customClass: {
          popup:
            "rounded-3xl border border-border shadow-2xl backdrop-blur-xl bg-background/90",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const navItems = ["How it Works", "Features", "Transformations"];

  return (
    <div className="flex flex-col w-full overflow-x-hidden font-sans">
      <div className="fixed top-0 left-1/4 w-[220px] sm:w-[350px] md:w-[500px] h-[220px] sm:h-[350px] md:h-[500px] bg-primary/10 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
      <div className="fixed bottom-0 right-1/4 w-[260px] sm:w-[420px] md:w-[600px] h-[260px] sm:h-[420px] md:h-[600px] bg-amber-500/10 rounded-full blur-[90px] sm:blur-[120px] md:blur-[150px] pointer-events-none -z-10 mix-blend-screen" />

      <div className="fixed top-0 w-full z-50">
        <a
          href="#early-access"
          className="w-full gradient-gold text-primary-foreground py-2 md:py-2.5 px-3 sm:px-4 flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs md:text-sm font-bold shadow-md relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 animate-[pulse_2s_ease-in-out_infinite] pointer-events-none" />
          <Timer className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 group-hover:scale-110 transition-transform" />
          <span className="relative z-10 text-center leading-tight">
            Limited Time Offer: Join Early Access &amp; Get Special Pricing!
          </span>
          <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 ml-1 relative z-10 group-hover:translate-x-1 transition-transform hidden sm:block shrink-0" />
        </a>

        <header
          className={cn(
            "w-full backdrop-blur-xl border-b transition-all duration-300",
            scrolled
              ? "bg-background/85 border-border/60 shadow-sm"
              : "bg-background/60 border-border/30",
          )}
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between p-3 sm:p-4 md:px-6 h-14 sm:h-16 md:h-20">
            <a
              href="/"
              className="flex items-center gap-2 md:gap-3 group shrink-0"
            >
              <div className="relative gradient-gold p-2 md:p-2.5 rounded-xl shadow-gold group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <FacetMark className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
              </div>
              <h1 className="text-base sm:text-lg md:text-2xl font-black tracking-tight text-foreground font-serif">
                TechX AI{" "}
                <span className="text-primary drop-shadow-md">Jewel</span>
              </h1>
            </a>

            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                  className="relative text-sm font-bold text-muted-foreground hover:text-primary transition-colors py-2 group"
                >
                  {item}
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full rounded-full opacity-0 group-hover:opacity-100" />
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#early-access"
                className="font-bold rounded-full px-7 py-2 bg-foreground text-background hover:bg-primary hover:text-primary-foreground shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all duration-300"
              >
                Join Early Access
              </a>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <a
                href="#early-access"
                className="font-bold rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs bg-foreground text-background shadow-md whitespace-nowrap"
              >
                Access
              </a>
              <button
                aria-label="Toggle menu"
                className="text-foreground p-2 hover:bg-muted/50 rounded-full transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="lg:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border/50 flex flex-col px-6 py-8 gap-6 shadow-2xl z-50"
              >
                <div className="flex flex-col gap-6 border-b border-border/50 pb-8">
                  {navItems.map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                      className="text-lg font-black text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item}
                    </a>
                  ))}
                </div>
                <a
                  href="#early-access"
                  className="w-full font-black text-lg flex items-center justify-center py-4 rounded-2xl gradient-gold text-primary-foreground shadow-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Join Early Access
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      <main className="flex-1 flex flex-col items-center w-full pt-24 sm:pt-28 md:pt-32">
        <section className="relative w-full pt-4 sm:pt-8 md:pt-12 pb-16 sm:pb-20 md:pb-32 overflow-visible">
          <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 sm:gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-full bg-background/40 backdrop-blur-md border border-border/50 mb-5 sm:mb-6 md:mb-8 shadow-sm hover:border-primary/30 transition-colors">
                  <Sparkles
                    className="h-4 w-4 md:h-5 md:w-5 text-primary animate-pulse shrink-0"
                    strokeWidth={2.5}
                  />
                  <span className="text-xs md:text-sm font-bold text-foreground tracking-wide">
                    India's First AI Studio for Jewellers
                  </span>
                  <span className="ml-0.5 md:ml-2 text-[9px] md:text-[10px] font-black text-primary-foreground bg-primary px-2 py-1 rounded-md tracking-wider shadow-sm">
                    EARLY ACCESS
                  </span>
                </div>

                <h1 className="font-serif text-[2.5rem] leading-[1.08] sm:text-5xl md:text-6xl lg:text-[72px] font-black tracking-tighter text-foreground drop-shadow-sm">
                  Turn simple photos into <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-400 to-primary/60">
                    luxury campaigns
                  </span>{" "}
                  <br className="hidden md:block" />
                  in seconds.
                </h1>

                <p className="mt-5 sm:mt-6 md:mt-8 text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-medium">
                  Upload a phone photo and instantly generate catalogue images,
                  model photos, Instagram posts and reels — powered by our
                  robust AI infrastructure.
                </p>

                <ul className="mt-7 sm:mt-8 md:mt-10 flex flex-col gap-2.5 sm:gap-3 md:gap-4">
                  {[
                    "No photographer needed",
                    "No expensive designers required",
                    "Marketing content generated in seconds",
                  ].map((item, i) => (
                    <motion.li
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      key={item}
                      className="flex items-center gap-3 md:gap-4 text-sm sm:text-base md:text-lg font-bold text-foreground/90"
                    >
                      <span className="h-6 w-6 md:h-7 md:w-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                        <Check
                          className="h-3 w-3 md:h-4 md:w-4 text-primary"
                          strokeWidth={4}
                        />
                      </span>
                      {item}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-9 sm:mt-10 md:mt-12 flex flex-wrap gap-3 sm:gap-4">
                  <a
                    href="#early-access"
                    className="inline-flex items-center justify-center h-13 sm:h-14 md:h-16 rounded-full px-7 sm:px-8 md:px-10 text-sm sm:text-base md:text-lg font-black gradient-gold text-primary-foreground shadow-gold hover:shadow-primary/40 hover:-translate-y-1 transition-all group w-full sm:w-auto"
                  >
                    Start Generating Now
                    <ArrowRight className="ml-2 md:ml-3 h-5 w-5 md:h-6 md:w-6 transition-transform group-hover:translate-x-2" />
                  </a>
                </div>

                <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-muted-foreground">
                  {[
                    ["500+", "Jewellers waitlisted"],
                    ["<3 min", "Avg. turnaround"],
                    ["₹0", "Photography cost"],
                  ].map(([stat, label]) => (
                    <div key={label} className="flex flex-col">
                      <span className="text-xl sm:text-2xl font-black text-foreground font-serif">
                        {stat}
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="relative mt-4 lg:mt-0"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-tr from-primary/30 to-amber-300/10 rounded-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem] blur-xl md:blur-2xl opacity-60" />
                <FacetMark className="absolute -top-4 -left-4 h-10 w-10 text-primary/40 -rotate-12 z-20 hidden sm:block" />
                <div className="relative rounded-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem] bg-card/60 backdrop-blur-xl border border-border/50 overflow-hidden p-2 md:p-3 shadow-2xl">
                  <div className="flex items-center gap-2 px-4 md:px-5 py-3 md:py-4 bg-muted/40 rounded-t-[1.25rem] sm:rounded-t-[1.5rem] md:rounded-t-3xl border-b border-border/30">
                    <span className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-green-400/80" />
                    <div className="ml-3 md:ml-4 px-2.5 md:px-4 py-1 md:py-1.5 rounded-lg bg-background/80 text-[9px] md:text-[12px] font-bold text-muted-foreground border border-border/50 shadow-sm flex-1 text-center font-mono truncate">
                      studio.techxai.com/magic
                    </div>
                  </div>
                  <div className="p-3 md:p-4 grid grid-cols-2 gap-3 md:gap-4 bg-background/40 rounded-b-[1.25rem] sm:rounded-b-[1.5rem] md:rounded-b-3xl">
                    <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-muted aspect-[3/4] shadow-inner">
                      <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 md:top-4 md:left-4 z-10 px-2 py-1 sm:px-2.5 sm:py-1 md:px-3 md:py-1.5 rounded-lg bg-black/70 backdrop-blur-md text-white text-[8px] sm:text-[9px] md:text-[10px] font-black uppercase tracking-widest border border-white/10">
                        Before
                      </div>
                      <img
                        src={images.beforeRing}
                        alt="Raw phone photo"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-primary/5 border border-primary/30 aspect-[3/4] shadow-lg">
                      <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 md:top-4 md:left-4 z-10 px-2 py-1 sm:px-2.5 sm:py-1 md:px-3 md:py-1.5 rounded-lg gradient-gold text-primary-foreground text-[8px] sm:text-[9px] md:text-[10px] font-black uppercase tracking-widest shadow-md">
                        After • AI
                      </div>
                      <img
                        src={images.afterRing}
                        alt="Luxury catalogue image"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="w-full py-14 sm:py-20 md:py-24 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6 relative z-10">
            <motion.div
              className="text-center max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <span className="inline-flex items-center gap-2 text-xs md:text-sm font-black uppercase tracking-[0.2em] text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                <FacetMark className="h-3.5 w-3.5" />
                The Reality Check
              </span>
              <h2 className="mt-5 sm:mt-6 md:mt-8 font-serif text-3xl sm:text-4xl md:text-5xl font-black leading-[1.15] tracking-tight">
                Jewellery stores are bleeding money on traditional shoots.
              </h2>
            </motion.div>

            <div className="mt-10 sm:mt-12 md:mt-16 grid sm:grid-cols-2 gap-3.5 sm:gap-4 md:gap-6">
              {[
                {
                  icon: IndianRupee,
                  text: "Professional jewellery photoshoots cost ₹30,000+",
                },
                {
                  icon: ImageIcon,
                  text: "Designers charge premium rates for every single image edit",
                },
                {
                  icon: Camera,
                  text: "Raw phone photos look dull and hurt brand trust",
                },
                {
                  icon: Calendar,
                  text: "Creating daily engaging Instagram content is exhausting",
                },
              ].map(({ icon: Icon, text }, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 }}
                  key={text}
                  className="flex items-start gap-4 md:gap-5 p-5 md:p-8 rounded-[1.25rem] sm:rounded-[1.5rem] md:rounded-[2rem] bg-card/40 backdrop-blur-md border border-border/50 hover:border-primary/40 hover:bg-card/60 hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    <Icon
                      className="h-5 w-5 md:h-6 md:w-6 text-primary"
                      strokeWidth={2.5}
                    />
                  </div>
                  <p className="text-[15px] sm:text-base md:text-lg font-bold text-foreground/80 pt-1 md:pt-2 leading-snug">
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="mt-10 sm:mt-12 md:mt-16 text-center text-lg sm:text-2xl md:text-3xl font-black text-foreground max-w-3xl mx-auto leading-tight font-serif"
            >
              Your jewellery may be premium —{" "}
              <span className="text-primary underline decoration-primary/30 underline-offset-4 md:underline-offset-8">
                but bad photos make it look cheap.
              </span>
            </motion.p>
          </div>
        </section>

        <section
          id="how-it-works"
          className="w-full py-14 sm:py-20 md:py-24 relative border-t border-border/20"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6 relative z-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs md:text-sm font-black uppercase tracking-[0.2em] text-primary">
                How it Works
              </span>
              <h2 className="mt-3 md:mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-black leading-[1.15] tracking-tight">
                Studio-grade results in 3 clicks.
              </h2>
            </div>

            <div className="mt-10 sm:mt-16 md:mt-20 relative grid md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
              <div className="hidden md:block absolute top-[4.5rem] left-[16.5%] right-[16.5%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

              {[
                {
                  icon: Upload,
                  num: "01",
                  title: "Upload your photo",
                  desc: "Take a simple phone photo of your ring, necklace, earrings or bracelet.",
                },
                {
                  icon: Wand2,
                  num: "02",
                  title: "Choose a style",
                  desc: "Select catalogue layouts, luxury backgrounds, or lifelike AI model drapes.",
                },
                {
                  icon: Download,
                  num: "03",
                  title: "Download & Post",
                  desc: "AI delivers stunning, high-res images ready for Instagram, ads and print.",
                },
              ].map(({ icon: Icon, num, title, desc }, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  key={num}
                  className="group relative p-6 sm:p-8 md:p-10 rounded-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem] bg-background/50 backdrop-blur-xl border border-border/50 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="flex items-center justify-between mb-7 sm:mb-8 md:mb-10">
                    <div className="h-13 w-13 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-xl md:rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 gradient-gold transition-all duration-500">
                      <Icon
                        className="h-6 w-6 md:h-7 md:w-7 text-background group-hover:text-primary-foreground transition-colors"
                        strokeWidth={2.5}
                      />
                    </div>
                    <span className="text-4xl md:text-5xl font-black text-muted-foreground/20 tabular-nums font-mono group-hover:text-primary/20 transition-colors">
                      {num}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-black mb-2.5 sm:mb-3 md:mb-4 tracking-tight font-serif">
                    {title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground font-medium leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="features"
          className="w-full py-14 sm:py-20 md:py-24 relative"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 md:mb-20">
              <span className="text-xs md:text-sm font-black uppercase tracking-[0.2em] text-primary">
                Features
              </span>
              <h2 className="mt-3 md:mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-black leading-[1.15] tracking-tight">
                An entire marketing team, powered by AI.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-8">
              {[
                {
                  icon: UserSquare2,
                  title: "AI Model Generator",
                  desc: "Instantly place your jewellery on realistic diverse models without organizing shoots.",
                  highlight: true,
                },
                {
                  icon: Sparkles,
                  title: "Luxury Backgrounds",
                  desc: "Transform plain, messy photos into premium editorial & catalogue visuals.",
                },
                {
                  icon: Palette,
                  title: "Instagram Post Creator",
                  desc: "Generate ready-to-post graphics with tailored brand aesthetics and styling.",
                },
                {
                  icon: Film,
                  title: "Reel Generator",
                  desc: "Turn static photos into engaging short promotional videos for social media ads.",
                },
                {
                  icon: BookOpen,
                  title: "Catalogue Builder",
                  desc: "Batch process and combine multiple products into professional digital lookbooks.",
                },
              ].map(({ icon: Icon, title, desc, highlight }, i) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 }}
                  key={title}
                  className={cn(
                    "group relative p-6 sm:p-8 md:p-10 rounded-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem] border transition-all duration-500 hover:-translate-y-2 flex flex-col overflow-hidden",
                    highlight
                      ? "gradient-gold text-primary-foreground border-transparent shadow-xl shadow-primary/20 lg:row-span-2"
                      : "bg-card/40 backdrop-blur-md border-border/50 hover:border-primary/40 hover:bg-card/80 hover:shadow-xl",
                  )}
                >
                  {highlight && (
                    <div className="absolute inset-0 opacity-[0.15] pointer-events-none bg-[radial-gradient(circle_at_top_right,white,transparent_55%)]" />
                  )}
                  <div className="flex items-start justify-between mb-6 md:mb-8 relative z-10">
                    <div
                      className={cn(
                        "h-12 w-12 md:h-14 md:w-14 rounded-xl md:rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                        highlight
                          ? "bg-black/20 border border-white/20"
                          : "bg-primary/10 border border-primary/20",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-6 w-6 md:h-7 md:w-7",
                          highlight
                            ? "text-primary-foreground"
                            : "text-primary",
                        )}
                        strokeWidth={2.5}
                      />
                    </div>
                    <ArrowUpRight
                      className={cn(
                        "h-5 w-5 md:h-6 md:w-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1",
                        highlight
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground",
                      )}
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black mb-2.5 sm:mb-3 md:mb-4 tracking-tight font-serif relative z-10">
                    {title}
                  </h3>
                  <p
                    className={cn(
                      "text-sm md:text-base font-medium leading-relaxed flex-1 relative z-10",
                      highlight
                        ? "text-primary-foreground/90"
                        : "text-muted-foreground",
                    )}
                  >
                    {desc}
                  </p>

                  {highlight && (
                    <div className="mt-8 md:mt-auto pt-8 md:pt-10 border-t border-white/20 relative z-10">
                      <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-white/70 mb-3 md:mb-4">
                        Most loved capability
                      </p>
                      <p className="text-sm md:text-base text-white font-medium leading-relaxed">
                        From a single phone photo to a full editorial campaign —
                        generate dozens of model variations in minutes. No
                        agencies required.
                      </p>
                      <div className="mt-5 md:mt-6 flex flex-wrap gap-2">
                        {["Bridal Sets", "Casual Wear", "Editorial"].map(
                          (t) => (
                            <span
                              key={t}
                              className="px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl bg-black/20 backdrop-blur-sm text-white text-[10px] md:text-xs font-bold tracking-wider border border-white/10"
                            >
                              {t}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="transformations"
          className="w-full py-14 sm:py-20 md:py-24 relative overflow-hidden border-t border-border/20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6 relative z-10">
            <motion.div
              className="text-center mb-10 sm:mb-16 md:mb-20 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 bg-primary/10 border border-primary/20 rounded-full mb-5 sm:mb-6 md:mb-8 shadow-sm backdrop-blur-sm">
                <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                <span className="text-primary font-black text-[10px] md:text-xs uppercase tracking-[0.2em]">
                  Interactive Showcase
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black mb-4 md:mb-6 text-foreground tracking-tight">
                Drag the slider. See the magic.
              </h2>

              <p className="text-[15px] sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                Experience how TechX AI identifies raw jewellery and completely
                reimagines the lighting, setting, and description for maximum
                conversion.
              </p>
            </motion.div>

            <div className="grid gap-5 sm:gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3">
              {jewelryItems.map((item, i) => (
                <JewelCompareCard key={item.oldName} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="early-access"
          className="w-full py-14 sm:py-20 md:py-24 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary/5 border-t border-primary/10 backdrop-blur-sm pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] md:w-[800px] h-[350px] sm:h-[600px] md:h-[800px] bg-primary/10 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-5 md:px-6 relative z-20">
            <div className="text-center mb-8 sm:mb-16">
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tighter leading-tight drop-shadow-md">
                Secure your spot. <br className="hidden sm:block" /> Be the top
                500.
              </h2>
              <p className="mt-4 md:mt-6 text-[15px] sm:text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto leading-relaxed">
                Drop your details below. We are personally onboarding founding
                members with locked-in early bird pricing and a dedicated demo.
              </p>
            </div>

            <div className="bg-card/70 backdrop-blur-2xl rounded-[1.75rem] sm:rounded-[2.5rem] md:rounded-[3rem] border border-border/60 shadow-2xl overflow-hidden relative mx-auto w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

              <div className="px-5 sm:px-10 py-5 sm:py-6 md:py-8 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-muted/20 relative z-10">
                <div>
                  <div className="text-foreground font-black tracking-tight text-lg sm:text-2xl font-serif">
                    Founder Reservation
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-primary mt-1 md:mt-2">
                    Application Form
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-muted-foreground">
                  <Gem className="h-4 w-4 text-primary" />
                  <span className="text-xs font-bold">
                    1 minutes to complete
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleFormSubmit}
                className="p-5 sm:p-10 space-y-7 sm:space-y-8 md:space-y-10 relative z-10"
              >
                <div className="grid gap-4 sm:gap-5 md:gap-6 md:grid-cols-2">
                  {[
                    {
                      label: "Owner Name",
                      name: "owner_name",
                      type: "text",
                      placeholder: "e.g. Rahul Sharma",
                    },
                    {
                      label: "Business Name",
                      name: "business_name",
                      type: "text",
                      placeholder: "e.g. Royal Jewellers",
                    },
                    {
                      label: "Mobile Number",
                      name: "mobile",
                      type: "tel",
                      placeholder: "9876543210",
                      pattern: "^[6-9]\\d{9}$",
                      title: "Valid 10-digit number",
                    },
                    {
                      label: "Email Address",
                      name: "email",
                      type: "email",
                      placeholder: "rahul@royal.com",
                    },
                    {
                      label: "City",
                      name: "city",
                      type: "text",
                      placeholder: "Mumbai",
                    },
                    {
                      label: "Monthly AI/Photo Budget ₹",
                      name: "monthly_expences",
                      type: "number",
                      placeholder: "25000",
                      min: "1",
                    },
                  ].map((field) => (
                    <div key={field.name} className="space-y-1.5 sm:space-y-2">
                      <label className="text-[10px] md:text-[11px] font-black text-muted-foreground uppercase tracking-[0.15em] px-1 flex items-center gap-1">
                        {field.label} <span className="text-primary">*</span>
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        required
                        pattern={field.pattern}
                        title={field.title}
                        min={field.min}
                        value={(formData as any)[field.name]}
                        onChange={handleInputChange}
                        className="w-full h-12 sm:h-14 md:h-16 bg-background/50 backdrop-blur-md rounded-xl md:rounded-2xl focus:bg-background focus:ring-2 focus:ring-primary/50 transition-all font-bold px-4 md:px-5 border border-border/60 outline-none hover:border-primary/30 shadow-inner text-sm md:text-base"
                        placeholder={field.placeholder}
                      />
                    </div>
                  ))}
                </div>

                <div className="rounded-[1.25rem] sm:rounded-[1.5rem] md:rounded-[2rem] border bg-[#0a0a0a] text-white p-5 sm:p-8 md:p-10 relative overflow-hidden border-border/30 shadow-2xl group">
                  <div className="absolute -top-20 -right-20 md:-top-32 md:-right-32 w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full blur-[80px] md:blur-[100px] pointer-events-none group-hover:bg-primary/30 transition-colors duration-1000" />
                  <div className="absolute -bottom-20 -left-20 md:-bottom-32 md:-left-32 w-64 h-64 md:w-96 md:h-96 bg-amber-500/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />

                  <div className="relative z-10">
                    <div className="text-sm sm:text-base md:text-lg font-black tracking-tight flex items-center gap-2 font-serif">
                      Expected Investment for TechX AI{" "}
                      <span className="text-primary text-lg md:text-xl">*</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm md:text-base text-white/60 font-medium leading-relaxed max-w-lg">
                      If the AI studio completely removes your need for
                      photoshoots and designers, what would you comfortably
                      invest per month?
                    </p>

                    <div className="mt-7 sm:mt-10 md:mt-12 text-center">
                      <div className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter tabular-nums text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 drop-shadow-lg font-serif">
                        {formatINR(displayBudget)}
                      </div>
                      <div className="mt-1 md:mt-2 text-xs md:text-sm font-black text-white/40 uppercase tracking-[0.3em]">
                        / month
                      </div>
                    </div>

                    <div className="mt-7 sm:mt-10">
                      <input
                        type="range"
                        min={1000}
                        max={10000}
                        step={500}
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="w-full appearance-none cursor-pointer outline-none"
                        style={{
                          background: `linear-gradient(to right, hsl(var(--primary)) ${trackFillPct}%, rgba(255,255,255,0.1) ${trackFillPct}%)`,
                          height: "8px",
                          borderRadius: "999px",
                        }}
                      />
                      <style>{`
                        input[type=range]::-webkit-slider-thumb {
                          -webkit-appearance: none;
                          height: 24px;
                          width: 24px;
                          border-radius: 50%;
                          background: #fff;
                          box-shadow: 0 0 15px rgba(0,0,0,0.5);
                          border: 4px solid hsl(var(--primary));
                          margin-top: -8px;
                          transition: transform 0.1s;
                        }
                        @media (min-width: 768px) {
                          input[type=range]::-webkit-slider-thumb {
                            height: 28px;
                            width: 28px;
                            border: 5px solid hsl(var(--primary));
                            margin-top: -10px;
                          }
                        }
                        input[type=range]::-webkit-slider-thumb:hover {
                          transform: scale(1.15);
                        }
                      `}</style>
                      <div className="mt-4 md:mt-5 flex items-center justify-between text-[10px] md:text-xs font-black uppercase tracking-widest text-white/40 px-1">
                        <span>₹1K</span>
                        <div className="flex-1 border-b-2 border-dotted border-white/10 mx-3 md:mx-4" />
                        <span>₹10K</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4 md:gap-5">
                  {[
                    { label: "I'd like a personal live demo", name: "is_demo" },
                    { label: "Lock in Early Bird Discount", name: "discount" },
                  ].map((checkbox) => (
                    <label
                      key={checkbox.name}
                      className="flex items-center gap-3 md:gap-4 rounded-xl md:rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm p-4 md:p-5 hover:bg-background hover:border-primary/40 transition-all cursor-pointer group shadow-sm"
                    >
                      <div className="relative flex items-center justify-center shrink-0">
                        <input
                          type="checkbox"
                          name={checkbox.name}
                          checked={(formData as any)[checkbox.name]}
                          onChange={handleInputChange}
                          className="peer appearance-none w-5 h-5 md:w-6 md:h-6 border-2 border-muted-foreground/30 rounded-md md:rounded-lg checked:border-primary checked:bg-primary transition-all cursor-pointer"
                        />
                        <Check
                          className="absolute w-3 h-3 md:w-4 md:h-4 text-primary-foreground opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                          strokeWidth={4}
                        />
                      </div>
                      <span className="text-sm md:text-base font-bold text-foreground group-hover:text-primary transition-colors">
                        {checkbox.label}
                      </span>
                    </label>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-13 sm:h-16 md:h-20 gradient-gold text-primary-foreground text-sm sm:text-lg md:text-xl font-black uppercase tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.2em] rounded-xl md:rounded-2xl hover:shadow-[0_0_30px_rgba(var(--primary),0.4)] hover:-translate-y-1 transition-all duration-300 group border-none disabled:opacity-70 flex items-center justify-center shadow-xl"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-3 h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      Submit Application
                      <ArrowRight className="ml-3 md:ml-4 h-5 w-5 md:h-7 md:w-7 group-hover:translate-x-2 md:group-hover:translate-x-3 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-8 sm:py-10 md:py-12 bg-background/80 backdrop-blur-xl border-t border-border/50 relative z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 md:gap-8">
          <div className="flex flex-col items-center md:items-start gap-2 md:gap-3">
            <a href="/" className="flex items-center gap-2 md:gap-3">
              <div className="bg-primary/10 p-2 rounded-xl border border-primary/20">
                <FacetMark className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <span className="text-lg md:text-xl font-black tracking-tight text-foreground font-serif">
                TechX AI Jewel
              </span>
            </a>
            <span className="text-xs md:text-sm font-bold tracking-wide text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} TechX AI Jewel Inc. All rights
              reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-6 md:gap-x-10 gap-y-3 md:gap-y-4 text-xs md:text-sm font-black uppercase tracking-wider">
            {navItems.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
