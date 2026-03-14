import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  ChevronRight,
  Globe,
  Menu,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  Shield,
  ShoppingCart,
  Sparkles,
  Star,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiInstagram, SiWhatsapp, SiYoutube } from "react-icons/si";
import { toast } from "sonner";
import {
  useGetAllBlogPosts,
  useGetAllProducts,
  useGetAllTestimonials,
  useSeedData,
  useSubmitConsultation,
} from "./hooks/useQueries";

const PRODUCT_IMAGES = [
  "/assets/generated/rudraksha-1mukhi.dim_600x600.jpg",
  "/assets/generated/rudraksha-5mukhi.dim_600x600.jpg",
  "/assets/generated/rudraksha-7mukhi.dim_600x600.jpg",
  "/assets/generated/rudraksha-9mukhi.dim_600x600.jpg",
  "/assets/generated/rudraksha-11mukhi.dim_600x600.jpg",
  "/assets/generated/rudraksha-14mukhi.dim_600x600.jpg",
  "/assets/generated/rudraksha-nepali.dim_600x600.jpg",
  "/assets/generated/rudraksha-indonesian.dim_600x600.jpg",
];

interface CartItem {
  productId: string;
  name: string;
  price: bigint;
  quantity: number;
  image: string;
}

function formatPrice(price: bigint): string {
  return new Intl.NumberFormat("en-IN").format(Number(price));
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1 },
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);
  return ref;
}

function GoldDivider() {
  return <div className="gold-divider my-6" />;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className="w-4 h-4"
          fill={n <= rating ? "#c9a84c" : "none"}
          stroke={n <= rating ? "#c9a84c" : "#666"}
        />
      ))}
    </div>
  );
}

function FloatingParticles() {
  const particleIds = [
    "p0",
    "p1",
    "p2",
    "p3",
    "p4",
    "p5",
    "p6",
    "p7",
    "p8",
    "p9",
    "p10",
    "p11",
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particleIds.map((pid, i) => (
        <div
          key={pid}
          className="absolute w-2 h-2 rounded-full animate-float-up"
          style={{
            left: `${5 + i * 8}%`,
            bottom: `${10 + (i % 4) * 15}%`,
            backgroundColor:
              i % 3 === 0 ? "#c9a84c" : i % 3 === 1 ? "#FF9933" : "#f5f0e8",
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${3 + (i % 3)}s`,
            opacity: 0.6 + (i % 4) * 0.1,
            width: `${4 + (i % 4) * 3}px`,
            height: `${4 + (i % 4) * 3}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [consultForm, setConsultForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const { data: products } = useGetAllProducts();
  const { data: testimonials } = useGetAllTestimonials();
  const { data: blogPosts } = useGetAllBlogPosts();
  const submitConsultation = useSubmitConsultation();
  useSeedData();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = (
    productId: string,
    name: string,
    price: bigint,
    image: string,
  ) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { productId, name, price, quantity: 1, image }];
    });
    toast.success(`${name} added to cart!`, {
      style: {
        background: "#1a1208",
        border: "1px solid #c9a84c",
        color: "#f5f0e8",
      },
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultForm.name || !consultForm.phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    try {
      await submitConsultation.mutateAsync(consultForm);
      toast.success(
        "🙏 Consultation request submitted! Our astrologer will contact you within 24 hours.",
        {
          style: {
            background: "#1a1208",
            border: "1px solid #c9a84c",
            color: "#f5f0e8",
          },
          duration: 5000,
        },
      );
      setConsultForm({ name: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  // Reveal refs
  const trustRef = useReveal();
  const productsRef = useReveal();
  const whyRef = useReveal();
  const consultRef = useReveal();
  const testimonialsRef = useReveal();
  const aboutRef = useReveal();
  const blogRef = useReveal();

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#0a0806", color: "#f5f0e8" }}
    >
      <Toaster position="top-right" />

      {/* ===== NAVBAR ===== */}
      <nav
        data-ocid="nav.panel"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ink/95 backdrop-blur-md border-b border-gold/20 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2"
            data-ocid="nav.link"
          >
            <span
              className="text-2xl font-cormorant font-bold"
              style={{
                color: "#c9a84c",
                textShadow: "0 0 20px rgba(201,168,76,0.4)",
              }}
            >
              ॐ Rudraksha Divine
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Home", "Products", "About", "Consultation", "Blog"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  data-ocid={"nav.link"}
                  className="text-sm font-medium transition-colors hover:text-gold-DEFAULT"
                  style={{ color: "#d4c5a0", letterSpacing: "0.05em" }}
                >
                  {link}
                </a>
              ),
            )}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              data-ocid="nav.toggle"
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full transition-all hover:bg-gold/10"
              style={{ color: "#c9a84c" }}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold"
                  style={{ background: "#FF9933", color: "#0a0806" }}
                >
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="md:hidden p-2"
              style={{ color: "#c9a84c" }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t px-4 py-4 flex flex-col gap-4"
            style={{
              background: "#0d0a06",
              borderColor: "rgba(201,168,76,0.2)",
            }}
          >
            {["Home", "Products", "About", "Consultation", "Blog"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm py-2"
                  style={{ color: "#d4c5a0" }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link}
                </a>
              ),
            )}
          </div>
        )}
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section
        id="home"
        data-ocid="hero.section"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/assets/generated/hero-shiva.dim_1920x1080.jpg')`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,8,6,0.7) 0%, rgba(10,8,6,0.4) 50%, rgba(10,8,6,0.85) 100%)",
          }}
        />
        <FloatingParticles />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 py-20">
          <p
            className="text-xs font-dm-sans tracking-[0.3em] mb-6 animate-fade-in-up"
            style={{ color: "#c9a84c", letterSpacing: "0.3em" }}
          >
            SINCE 2009 • TRUSTED BY 50,000+ DEVOTEES
          </p>

          <h1
            className="font-cormorant font-semibold leading-tight mb-4 animate-fade-in-up"
            style={{
              fontSize: "clamp(3rem, 8vw, 6rem)",
              animationDelay: "0.2s",
            }}
          >
            Feel the Power of
            <br />
            <em
              className="animate-glow-pulse"
              style={{
                color: "#c9a84c",
                textShadow: "0 0 30px rgba(201,168,76,0.5)",
                fontStyle: "italic",
              }}
            >
              Divine Energy
            </em>
          </h1>

          <p
            className="text-lg md:text-xl mb-10 animate-fade-in-up font-dm-sans"
            style={{ color: "#d4c5a0", animationDelay: "0.4s" }}
          >
            Original Nepali Rudraksha | Energized &amp; Certified
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <a href="#products">
              <Button
                data-ocid="hero.primary_button"
                className="px-8 py-6 text-base font-semibold transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                  color: "#0a0806",
                  border: "none",
                  boxShadow: "0 0 30px rgba(201,168,76,0.4)",
                  fontFamily: "DM Sans",
                  letterSpacing: "0.05em",
                }}
              >
                Shop Now
              </Button>
            </a>
            <a href="#consultation">
              <Button
                data-ocid="hero.secondary_button"
                variant="outline"
                className="px-8 py-6 text-base font-semibold transition-all hover:scale-105"
                style={{
                  border: "1px solid #c9a84c",
                  color: "#c9a84c",
                  background: "rgba(201,168,76,0.05)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Check Your Rudraksha
              </Button>
            </a>
            <a href="#consultation">
              <Button
                data-ocid="hero.button"
                variant="outline"
                className="px-8 py-6 text-base font-semibold transition-all hover:scale-105"
                style={{
                  border: "1px solid #FF9933",
                  color: "#FF9933",
                  background: "rgba(255,153,51,0.05)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Free Consultation
              </Button>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div
            className="w-px h-10"
            style={{
              background: "linear-gradient(to bottom, #c9a84c, transparent)",
            }}
          />
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section
        data-ocid="trust.section"
        ref={trustRef}
        className="reveal py-6 border-y"
        style={{
          background:
            "linear-gradient(90deg, #0d0a06 0%, #1a1208 50%, #0d0a06 100%)",
          borderColor: "rgba(201,168,76,0.15)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 md:gap-0 md:justify-between items-center">
            {[
              { icon: Shield, label: "100% Original" },
              { icon: Award, label: "Lab Certified" },
              { icon: Sparkles, label: "Energized by Pandit" },
              { icon: Phone, label: "Free Consultation" },
              { icon: Package, label: "Cash on Delivery" },
              { icon: Globe, label: "Worldwide Shipping" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className="w-4 h-4" style={{ color: "#c9a84c" }} />
                <span
                  className="text-sm font-medium"
                  style={{ color: "#d4c5a0" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS SECTION ===== */}
      <section id="products" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div
            ref={productsRef}
            className="reveal text-center mb-16"
            data-ocid="products.section"
          >
            <p
              className="text-xs tracking-[0.3em] mb-3 font-dm-sans"
              style={{ color: "#FF9933" }}
            >
              DIVINE COLLECTION
            </p>
            <h2
              className="font-cormorant font-semibold mb-4"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#f5f0e8" }}
            >
              Sacred Collection
            </h2>
            <p className="text-lg" style={{ color: "#a09070" }}>
              Choose Your Divine Path
            </p>
            <GoldDivider />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {(products ?? []).map(([id, product], index) => (
              <ProductCard
                key={id.toString()}
                id={id.toString()}
                product={product}
                image={PRODUCT_IMAGES[index % PRODUCT_IMAGES.length]}
                index={index + 1}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY BUY FROM US ===== */}
      <section
        className="py-24 px-4"
        style={{
          background:
            "linear-gradient(180deg, #0a0806 0%, #110d08 50%, #0a0806 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div ref={whyRef} className="reveal text-center mb-16">
            <p
              className="text-xs tracking-[0.3em] mb-3 font-dm-sans"
              style={{ color: "#FF9933" }}
            >
              OUR PROMISE
            </p>
            <h2
              className="font-cormorant font-semibold mb-4"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#f5f0e8" }}
            >
              Why Devotees Trust Us
            </h2>
            <GoldDivider />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "100% Original",
                desc: "Genuine beads sourced directly from Nepal and Indonesia with full traceability.",
              },
              {
                icon: Award,
                title: "Lab Certified",
                desc: "Every bead comes with a government-approved lab certificate for authenticity.",
              },
              {
                icon: Sparkles,
                title: "Energized by Pandit",
                desc: "Ritually energized with Vedic mantras by certified priests following ancient traditions.",
              },
              {
                icon: Phone,
                title: "Free Consultation",
                desc: "Personal guidance from expert astrologers at no cost — before and after purchase.",
              },
              {
                icon: Package,
                title: "Cash on Delivery",
                desc: "Pay when you receive your order. Zero risk, maximum trust.",
              },
              {
                icon: Globe,
                title: "Worldwide Shipping",
                desc: "Fast, insured delivery to 50+ countries worldwide with real-time tracking.",
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="glass-card rounded-xl p-6 transition-all duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.3)",
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: "#c9a84c" }} />
                </div>
                <h3
                  className="font-cormorant font-semibold text-xl mb-2"
                  style={{ color: "#e8c97a" }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#a09070" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONSULTATION SECTION ===== */}
      <section
        id="consultation"
        data-ocid="consultation.section"
        className="py-24 px-4"
        style={{
          background:
            "linear-gradient(135deg, #1a0505 0%, #0d0806 50%, #0a0806 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div ref={consultRef} className="reveal">
            <div className="text-center mb-12">
              <p
                className="text-xs tracking-[0.3em] mb-3 font-dm-sans"
                style={{ color: "#FF9933" }}
              >
                FREE ASTROLOGY GUIDANCE
              </p>
              <h2
                className="font-cormorant font-semibold mb-4"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  color: "#f5f0e8",
                }}
              >
                Not Sure Which Rudraksha You Need?
              </h2>
              <p
                className="text-base max-w-2xl mx-auto"
                style={{ color: "#a09070" }}
              >
                Our expert astrologers will analyze your birth chart and
                recommend the perfect Rudraksha aligned with your planetary
                positions.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-8 md:p-12 mb-8">
              <form onSubmit={handleConsultSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="consult-name"
                      className="text-sm font-medium"
                      style={{ color: "#c9a84c" }}
                    >
                      Your Full Name *
                    </label>
                    <Input
                      id="consult-name"
                      data-ocid="consultation.input"
                      placeholder="Enter your name"
                      value={consultForm.name}
                      onChange={(e) =>
                        setConsultForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="border-gold/20 focus:border-gold bg-white/5 text-cream placeholder:text-white/30"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        borderColor: "rgba(201,168,76,0.2)",
                        color: "#f5f0e8",
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="consult-phone"
                      className="text-sm font-medium"
                      style={{ color: "#c9a84c" }}
                    >
                      Phone Number *
                    </label>
                    <Input
                      id="consult-phone"
                      data-ocid="consultation.input"
                      placeholder="+91 98765 43210"
                      value={consultForm.phone}
                      onChange={(e) =>
                        setConsultForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        borderColor: "rgba(201,168,76,0.2)",
                        color: "#f5f0e8",
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="consult-message"
                    className="text-sm font-medium"
                    style={{ color: "#c9a84c" }}
                  >
                    Horoscope Details / Your Concerns
                  </label>
                  <Textarea
                    id="consult-message"
                    data-ocid="consultation.textarea"
                    placeholder="Share your birth date, time, place and what you seek guidance for (health, wealth, career, relationships)..."
                    value={consultForm.message}
                    onChange={(e) =>
                      setConsultForm((f) => ({ ...f, message: e.target.value }))
                    }
                    rows={4}
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      borderColor: "rgba(201,168,76,0.2)",
                      color: "#f5f0e8",
                      resize: "none",
                    }}
                  />
                </div>
                <Button
                  data-ocid="consultation.submit_button"
                  type="submit"
                  disabled={submitConsultation.isPending}
                  className="w-full py-6 text-base font-semibold transition-all hover:scale-[1.02]"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                    color: "#0a0806",
                    border: "none",
                    boxShadow: "0 0 30px rgba(201,168,76,0.3)",
                  }}
                >
                  {submitConsultation.isPending
                    ? "Submitting..."
                    : "🙏 Get Free Consultation"}
                </Button>
              </form>
            </div>

            {/* Option Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: Upload,
                  label: "Upload Horoscope",
                  desc: "Send your birth chart for analysis",
                },
                {
                  icon: Phone,
                  label: "Talk to Astrologer",
                  desc: "Call us: +91 99999 99999",
                },
                {
                  icon: MessageCircle,
                  label: "Chat Now",
                  desc: "Instant WhatsApp consultation",
                },
              ].map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="glass-card rounded-xl p-6 text-center cursor-pointer hover:scale-105 transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{
                      background: "rgba(255,153,51,0.1)",
                      border: "1px solid rgba(255,153,51,0.3)",
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "#FF9933" }} />
                  </div>
                  <h4
                    className="font-cormorant font-semibold text-lg mb-1"
                    style={{ color: "#e8c97a" }}
                  >
                    {label}
                  </h4>
                  <p className="text-xs" style={{ color: "#a09070" }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-24 px-4" style={{ background: "#0a0806" }}>
        <div className="max-w-7xl mx-auto">
          <div
            ref={testimonialsRef}
            className="reveal"
            data-ocid="testimonials.section"
          >
            <div className="text-center mb-16">
              <p
                className="text-xs tracking-[0.3em] mb-3 font-dm-sans"
                style={{ color: "#FF9933" }}
              >
                SACRED STORIES
              </p>
              <h2
                className="font-cormorant font-semibold mb-4"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  color: "#f5f0e8",
                }}
              >
                What Our Devotees Say
              </h2>
              <GoldDivider />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(testimonials ?? []).map(([id, testimonial], index) => (
                <div
                  key={id.toString()}
                  className="glass-card rounded-xl p-6"
                  data-ocid={`testimonials.item.${index + 1}`}
                >
                  <StarRating rating={Number(testimonial.rating)} />
                  <p
                    className="text-sm leading-relaxed my-4 italic"
                    style={{ color: "#c9b898" }}
                  >
                    &ldquo;{testimonial.review}&rdquo;
                  </p>
                  <GoldDivider />
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{
                        background: "rgba(201,168,76,0.2)",
                        color: "#c9a84c",
                      }}
                    >
                      {testimonial.reviewer[0]}
                    </div>
                    <div>
                      <p
                        className="text-sm font-semibold font-cormorant"
                        style={{ color: "#e8c97a" }}
                      >
                        {testimonial.reviewer}
                      </p>
                      <p className="text-xs" style={{ color: "#806040" }}>
                        Verified Buyer
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT / RUDRAKSHA POWER SECTION ===== */}
      <section
        id="about"
        data-ocid="about.section"
        className="py-24 px-4"
        style={{
          background: "linear-gradient(180deg, #0a0806 0%, #0f0c08 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div ref={aboutRef} className="reveal">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left: Text + Tabs */}
              <div>
                <p
                  className="text-xs tracking-[0.3em] mb-3 font-dm-sans"
                  style={{ color: "#FF9933" }}
                >
                  ANCIENT WISDOM
                </p>
                <h2
                  className="font-cormorant font-semibold mb-6"
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                    color: "#f5f0e8",
                  }}
                >
                  The Ancient Power of Rudraksha
                </h2>

                <Tabs defaultValue="shiva" className="w-full">
                  <TabsList
                    className="grid grid-cols-2 md:grid-cols-4 gap-1 mb-6 p-1 rounded-lg"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    {[
                      { value: "shiva", label: "Shiva Connection" },
                      { value: "healing", label: "Healing Benefits" },
                      { value: "science", label: "Scientific Proof" },
                      { value: "spiritual", label: "Spiritual Energy" },
                    ].map(({ value, label }) => (
                      <TabsTrigger
                        key={value}
                        value={value}
                        data-ocid="about.tab"
                        className="text-xs font-medium transition-all"
                        style={{ fontFamily: "DM Sans" }}
                      >
                        {label}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  <TabsContent value="shiva" className="space-y-4">
                    <p style={{ color: "#c9b898", lineHeight: 1.8 }}>
                      According to the Shiva Purana, Rudraksha beads were born
                      from Lord Shiva's tears. When Shiva opened his eyes after
                      centuries of meditation, a few tears fell to earth and
                      became Rudraksha trees. These beads are considered to be
                      Shiva himself in physical form.
                    </p>
                    <p
                      style={{
                        color: "#a09070",
                        lineHeight: 1.8,
                        fontSize: "0.9rem",
                      }}
                    >
                      The word Rudraksha means &ldquo;eyes of Rudra
                      (Shiva).&rdquo; Wearing Rudraksha is equivalent to wearing
                      the grace of Lord Shiva. It connects the wearer directly
                      to divine consciousness.
                    </p>
                  </TabsContent>

                  <TabsContent value="healing" className="space-y-4">
                    <p style={{ color: "#c9b898", lineHeight: 1.8 }}>
                      Rudraksha beads possess powerful healing properties. They
                      regulate blood pressure, reduce stress hormones, improve
                      focus and concentration, and provide relief from anxiety
                      and depression. Different mukhis (faces) heal different
                      aspects of health.
                    </p>
                    <p
                      style={{
                        color: "#a09070",
                        lineHeight: 1.8,
                        fontSize: "0.9rem",
                      }}
                    >
                      The electromagnetic properties of Rudraksha interact with
                      the body's bioelectric field, creating a protective shield
                      and enhancing the body's natural healing abilities.
                    </p>
                  </TabsContent>

                  <TabsContent value="science" className="space-y-4">
                    <p style={{ color: "#c9b898", lineHeight: 1.8 }}>
                      Modern science has validated what ancient sages knew.
                      Studies at IIT and AIIMS have confirmed that Rudraksha
                      beads have paramagnetic properties. They emit specific
                      electromagnetic frequencies that influence the human
                      nervous system positively.
                    </p>
                    <p
                      style={{
                        color: "#a09070",
                        lineHeight: 1.8,
                        fontSize: "0.9rem",
                      }}
                    >
                      The bioactive compounds in Rudraksha seeds have been found
                      to have anti-inflammatory, analgesic, and sedative
                      properties in peer-reviewed research papers.
                    </p>
                  </TabsContent>

                  <TabsContent value="spiritual" className="space-y-4">
                    <p style={{ color: "#c9b898", lineHeight: 1.8 }}>
                      For thousands of years, yogis and sages have used
                      Rudraksha to accelerate their spiritual evolution. The
                      beads create a protective cocoon around the wearer,
                      enhancing meditation depth, intuition, and connection to
                      higher consciousness.
                    </p>
                    <p
                      style={{
                        color: "#a09070",
                        lineHeight: 1.8,
                        fontSize: "0.9rem",
                      }}
                    >
                      Rudraksha is worn by millions of devotees as a constant
                      reminder of their spiritual journey and as a conduit for
                      divine blessings from Lord Shiva.
                    </p>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Right: Image with stats */}
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{ minHeight: 400 }}
              >
                <img
                  src="/assets/generated/hero-shiva.dim_1920x1080.jpg"
                  alt="Lord Shiva divine power"
                  className="w-full h-full object-cover absolute inset-0"
                  style={{ minHeight: 400 }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(10,8,6,0.7) 0%, rgba(139,0,0,0.3) 100%)",
                  }}
                />

                <div
                  className="relative p-8 flex flex-col justify-end h-full"
                  style={{ minHeight: 400 }}
                >
                  <div className="mt-auto grid grid-cols-3 gap-4 mt-64">
                    {[
                      { num: "50,000+", label: "Happy Devotees" },
                      { num: "15+", label: "Years of Trust" },
                      { num: "100%", label: "Lab Certified" },
                    ].map(({ num, label }) => (
                      <div
                        key={label}
                        className="glass-card rounded-xl p-4 text-center"
                      >
                        <p
                          className="font-cormorant font-bold text-2xl"
                          style={{ color: "#c9a84c" }}
                        >
                          {num}
                        </p>
                        <p
                          className="text-xs mt-1"
                          style={{ color: "#a09070" }}
                        >
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BLOG SECTION ===== */}
      <section
        id="blog"
        className="py-24 px-4"
        style={{ background: "#0a0806" }}
      >
        <div className="max-w-7xl mx-auto">
          <div ref={blogRef} className="reveal" data-ocid="blog.section">
            <div className="text-center mb-16">
              <p
                className="text-xs tracking-[0.3em] mb-3 font-dm-sans"
                style={{ color: "#FF9933" }}
              >
                SACRED KNOWLEDGE
              </p>
              <h2
                className="font-cormorant font-semibold mb-4"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  color: "#f5f0e8",
                }}
              >
                Sacred Knowledge
              </h2>
              <GoldDivider />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(blogPosts ?? []).map(([id, post], index) => (
                <div
                  key={id.toString()}
                  data-ocid={`blog.item.${index + 1}`}
                  className="glass-card rounded-xl overflow-hidden group cursor-pointer"
                >
                  <div
                    className="h-40 flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(139,0,0,0.4), rgba(201,168,76,0.2))",
                    }}
                  >
                    <span
                      className="text-4xl font-cormorant italic"
                      style={{ color: "rgba(201,168,76,0.5)" }}
                    >
                      ॐ
                    </span>
                  </div>

                  <div className="p-5">
                    <Badge
                      className="mb-3 text-xs"
                      style={{
                        background: "rgba(255,153,51,0.15)",
                        color: "#FF9933",
                        border: "1px solid rgba(255,153,51,0.3)",
                      }}
                    >
                      {post.category}
                    </Badge>
                    <h3
                      className="font-cormorant font-semibold text-lg leading-tight mb-3 group-hover:text-gold-DEFAULT transition-colors"
                      style={{ color: "#f5f0e8" }}
                    >
                      {post.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed mb-4 line-clamp-3"
                      style={{ color: "#806040" }}
                    >
                      {post.content}
                    </p>
                    <button
                      type="button"
                      data-ocid={"blog.button"}
                      className="flex items-center gap-1 text-xs font-medium transition-all hover:gap-2"
                      style={{ color: "#c9a84c" }}
                    >
                      Read More <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        data-ocid="footer.section"
        className="py-16 px-4 border-t"
        style={{
          background: "#080604",
          borderColor: "rgba(201,168,76,0.15)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <h3
                className="font-cormorant font-bold text-2xl mb-3"
                style={{ color: "#c9a84c" }}
              >
                ॐ Rudraksha Divine
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "#a09070" }}
              >
                India's most trusted source for 100% original, lab-certified,
                and energized Rudraksha beads since 2009.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  data-ocid="footer.link"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    color: "#c9a84c",
                  }}
                >
                  <SiInstagram className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  data-ocid="footer.link"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    color: "#c9a84c",
                  }}
                >
                  <SiYoutube className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919555429981?text=Namaste%21%20I%27m%20interested%20in%20your%20Rudraksha%20products.%20Please%20guide%20me."
                  data-ocid="footer.link"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: "rgba(37,211,102,0.1)",
                    border: "1px solid rgba(37,211,102,0.2)",
                    color: "#25d366",
                  }}
                >
                  <SiWhatsapp className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4
                className="font-cormorant font-semibold text-lg mb-4"
                style={{ color: "#e8c97a" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-2">
                {[
                  "1 Mukhi Rudraksha",
                  "5 Mukhi Rudraksha",
                  "7 Mukhi Rudraksha",
                  "14 Mukhi Rudraksha",
                  "Original Nepali",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#products"
                      data-ocid="footer.link"
                      className="text-sm transition-colors hover:text-gold-DEFAULT"
                      style={{ color: "#806040" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies */}
            <div>
              <h4
                className="font-cormorant font-semibold text-lg mb-4"
                style={{ color: "#e8c97a" }}
              >
                Policies
              </h4>
              <ul className="space-y-2">
                {[
                  "Privacy Policy",
                  "Shipping Policy",
                  "Return Policy",
                  "Terms of Service",
                  "Refund Policy",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#about"
                      data-ocid="footer.link"
                      className="text-sm transition-colors hover:text-gold-DEFAULT"
                      style={{ color: "#806040" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4
                className="font-cormorant font-semibold text-lg mb-4"
                style={{ color: "#e8c97a" }}
              >
                Contact
              </h4>
              <ul className="space-y-3">
                <li className="text-sm" style={{ color: "#806040" }}>
                  <span style={{ color: "#c9a84c" }}>📞</span> +91 99999 99999
                </li>
                <li className="text-sm" style={{ color: "#806040" }}>
                  <span style={{ color: "#c9a84c" }}>✉️</span>{" "}
                  divine@rudraksha.in
                </li>
                <li className="text-sm" style={{ color: "#806040" }}>
                  <span style={{ color: "#c9a84c" }}>📍</span> Haridwar,
                  Uttarakhand, India
                </li>
                <li>
                  <a
                    href="https://wa.me/919555429981?text=Namaste%21%20I%27m%20interested%20in%20your%20Rudraksha%20products.%20Please%20guide%20me."
                    data-ocid="footer.button"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
                    style={{
                      background: "rgba(37,211,102,0.15)",
                      border: "1px solid rgba(37,211,102,0.3)",
                      color: "#25d366",
                    }}
                  >
                    <SiWhatsapp className="w-4 h-4" /> WhatsApp Now
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 border-t text-sm"
            style={{ borderColor: "rgba(201,168,76,0.1)", color: "#604030" }}
          >
            <p>
              © {new Date().getFullYear()} Rudraksha Divine. All rights
              reserved. Made with devotion. 🙏
            </p>
            <p>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                className="hover:underline"
                style={{ color: "#c9a84c" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ===== FLOATING WHATSAPP ===== */}
      <div className="fixed bottom-6 right-6 z-50 group flex items-center gap-3">
        <span
          className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 bg-black text-white text-sm font-medium px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg pointer-events-none"
          style={{ border: "1px solid rgba(212,175,55,0.4)" }}
        >
          💬 Chat with us
        </span>
        <a
          href="https://wa.me/919555429981?text=Namaste%21%20I%27m%20interested%20in%20your%20Rudraksha%20products.%20Please%20guide%20me."
          data-ocid="whatsapp.button"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg animate-pulse-whatsapp transition-all hover:scale-110"
          style={{
            background: "#25d366",
            boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
          }}
        >
          <SiWhatsapp className="w-7 h-7 text-white" />
        </a>
      </div>

      {/* ===== CART SIDEBAR ===== */}
      {cartOpen && (
        // biome-ignore lint/a11y/useKeyWithClickEvents: overlay close
        <div
          className="fixed inset-0 z-50"
          style={{ background: "rgba(0,0,0,0.7)" }}
          onClick={() => setCartOpen(false)}
        />
      )}
      <div
        data-ocid="cart.panel"
        className={`fixed top-0 right-0 h-full w-80 md:w-96 z-50 flex flex-col cart-sidebar ${
          cartOpen ? "open" : ""
        }`}
        style={{
          background: "#0f0c08",
          borderLeft: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        <div
          className="flex items-center justify-between p-5 border-b"
          style={{ borderColor: "rgba(201,168,76,0.15)" }}
        >
          <h2
            className="font-cormorant font-semibold text-xl"
            style={{ color: "#e8c97a" }}
          >
            Your Sacred Cart
          </h2>
          <button
            type="button"
            data-ocid="cart.close_button"
            onClick={() => setCartOpen(false)}
            className="p-1 rounded-full hover:bg-white/10 transition-colors"
            style={{ color: "#c9a84c" }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div data-ocid="cart.empty_state" className="text-center py-20">
              <p
                className="font-cormorant text-3xl mb-2"
                style={{ color: "rgba(201,168,76,0.4)" }}
              >
                ॐ
              </p>
              <p style={{ color: "#806040" }}>Your cart is empty</p>
              <p className="text-sm mt-2" style={{ color: "#604030" }}>
                Add sacred Rudraksha beads to begin your journey
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.productId}
                className="flex gap-4 glass-card rounded-lg p-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold font-cormorant truncate"
                    style={{ color: "#e8c97a" }}
                  >
                    {item.name}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#c9a84c" }}>
                    ₹{formatPrice(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      data-ocid="cart.button"
                      onClick={() => updateQuantity(item.productId, -1)}
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                      style={{
                        background: "rgba(201,168,76,0.1)",
                        border: "1px solid rgba(201,168,76,0.3)",
                        color: "#c9a84c",
                      }}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span
                      className="text-sm w-6 text-center"
                      style={{ color: "#f5f0e8" }}
                    >
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      data-ocid="cart.button"
                      onClick={() => updateQuantity(item.productId, 1)}
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                      style={{
                        background: "rgba(201,168,76,0.1)",
                        border: "1px solid rgba(201,168,76,0.3)",
                        color: "#c9a84c",
                      }}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div
            className="p-5 border-t space-y-4"
            style={{ borderColor: "rgba(201,168,76,0.15)" }}
          >
            <div className="flex justify-between items-center">
              <span style={{ color: "#a09070" }}>Total</span>
              <span
                className="font-cormorant font-bold text-xl"
                style={{ color: "#c9a84c" }}
              >
                ₹{new Intl.NumberFormat("en-IN").format(cartTotal)}
              </span>
            </div>
            <Button
              data-ocid="cart.primary_button"
              className="w-full py-5 font-semibold"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                color: "#0a0806",
                border: "none",
              }}
              onClick={() =>
                toast.success("Redirecting to checkout...", {
                  style: {
                    background: "#1a1208",
                    border: "1px solid #c9a84c",
                    color: "#f5f0e8",
                  },
                })
              }
            >
              Proceed to Checkout
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({
  id,
  product,
  image,
  index,
  onAddToCart,
}: {
  id: string;
  product: {
    name: string;
    description: string;
    benefits: string;
    price: bigint;
  };
  image: string;
  index: number;
  onAddToCart: (id: string, name: string, price: bigint, image: string) => void;
}) {
  const benefits = product.benefits.split(",").slice(0, 3);
  const [showDetail, setShowDetail] = useState(false);

  return (
    <>
      <div
        data-ocid={`products.item.${index}`}
        className="glass-card rounded-xl overflow-hidden product-card-hover group"
      >
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "1/1" }}
        >
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(10,8,6,0.6) 0%, transparent 60%)",
            }}
          />
          <Badge
            className="absolute top-3 left-3 text-xs font-semibold tracking-wide"
            style={{
              background: "rgba(201,168,76,0.85)",
              color: "#0a0806",
              border: "none",
              backdropFilter: "blur(4px)",
              fontSize: "0.6rem",
              letterSpacing: "0.05em",
            }}
          >
            ENERGIZED &amp; CERTIFIED
          </Badge>
        </div>

        <div className="p-4">
          <h3
            className="font-cormorant font-semibold text-lg leading-tight mb-1"
            style={{ color: "#f5f0e8" }}
          >
            {product.name}
          </h3>
          <p
            className="font-cormorant font-bold text-xl mb-3"
            style={{ color: "#c9a84c" }}
          >
            ₹{formatPrice(product.price)}
          </p>

          <div className="flex flex-wrap gap-1 mb-4">
            {benefits.map((benefit) => (
              <span
                key={benefit}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(255,153,51,0.1)",
                  color: "#FF9933",
                  border: "1px solid rgba(255,153,51,0.2)",
                }}
              >
                {benefit.trim()}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              data-ocid={"products.secondary_button"}
              size="sm"
              variant="outline"
              className="flex-1 text-xs transition-all hover:scale-105"
              style={{
                border: "1px solid rgba(201,168,76,0.3)",
                color: "#c9a84c",
                background: "transparent",
                fontSize: "0.75rem",
              }}
              onClick={() => setShowDetail(true)}
            >
              View Details
            </Button>
            <Button
              data-ocid={"products.primary_button"}
              size="sm"
              className="flex-1 text-xs font-semibold transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                color: "#0a0806",
                border: "none",
                fontSize: "0.75rem",
              }}
              onClick={() =>
                onAddToCart(id, product.name, product.price, image)
              }
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {showDetail && (
        <div
          data-ocid="products.modal"
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{
            zIndex: 60,
            background: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(8px)",
          }}
          onClick={() => setShowDetail(false)}
          onKeyDown={(e) => e.key === "Escape" && setShowDetail(false)}
          role="presentation"
        >
          <div
            className="relative w-full max-w-lg rounded-2xl overflow-hidden"
            style={{
              background: "rgba(20,16,10,0.97)",
              border: "1px solid rgba(201,168,76,0.4)",
              boxShadow:
                "0 0 60px rgba(201,168,76,0.15), 0 30px 80px rgba(0,0,0,0.8)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            aria-modal="true"
          >
            {/* Close Button */}
            <button
              type="button"
              data-ocid="products.close_button"
              onClick={() => setShowDetail(false)}
              className="absolute top-4 right-4 z-10 flex items-center justify-center w-9 h-9 rounded-full transition-all hover:scale-110"
              style={{
                background: "rgba(201,168,76,0.15)",
                border: "1px solid rgba(201,168,76,0.4)",
                color: "#c9a84c",
              }}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            {/* Image */}
            <div className="relative" style={{ aspectRatio: "16/9" }}>
              <img
                src={image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(20,16,10,1) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2
                className="font-cormorant font-bold text-2xl mb-1 leading-tight"
                style={{ color: "#f5f0e8" }}
              >
                {product.name}
              </h2>
              <p
                className="font-cormorant font-bold text-2xl mb-4"
                style={{ color: "#c9a84c" }}
              >
                ₹{formatPrice(product.price)}
              </p>

              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "#a89880" }}
              >
                {product.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {product.benefits.split(",").map((benefit) => (
                  <span
                    key={benefit}
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(255,153,51,0.1)",
                      color: "#FF9933",
                      border: "1px solid rgba(255,153,51,0.25)",
                    }}
                  >
                    {benefit.trim()}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  data-ocid="products.modal.secondary_button"
                  className="flex-1 font-semibold transition-all hover:scale-105"
                  variant="outline"
                  style={{
                    border: "1px solid rgba(201,168,76,0.4)",
                    color: "#c9a84c",
                    background: "transparent",
                  }}
                  onClick={() => {
                    onAddToCart(id, product.name, product.price, image);
                    setShowDetail(false);
                  }}
                >
                  Add to Cart
                </Button>
                <Button
                  data-ocid="products.modal.primary_button"
                  className="flex-1 font-semibold transition-all hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                    color: "#0a0806",
                    border: "none",
                  }}
                  onClick={() => {
                    onAddToCart(id, product.name, product.price, image);
                    setShowDetail(false);
                  }}
                >
                  Buy Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
