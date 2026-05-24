import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone, MessageCircle, Calendar, Menu, X, ArrowRight, ArrowUp,
  Bone, Stethoscope, Brain, Activity, Accessibility, Baby,
  ShieldCheck, Clock, Home as HomeIcon, HeartHandshake, BadgeCheck, Wallet, Sparkles,
  Star, MapPin, Mail, ChevronDown, CheckCircle2, GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";
import { BookingDialog } from "@/components/site/BookingDialog";
import heroImg from "@/assets/hero-physio.jpg";
import aboutImg from "@/assets/about-physio.jpg";
import benefitsImg from "@/assets/benefits-physio.jpg";
import therapistImg from "@/assets/therapist-portrait.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const PHONE = "8309299952";
const WHATSAPP = `https://wa.me/918309299952?text=${encodeURIComponent("Hi! I'd like to book a home physiotherapy session in Hyderabad.")}`;

const services = [
  { icon: Bone, title: "Orthopedic Physiotherapy", items: ["Back pain", "Neck pain", "Knee pain", "Frozen shoulder", "Arthritis", "Joint stiffness"] },
  { icon: Stethoscope, title: "Post-Surgery Rehabilitation", items: ["Knee replacement", "Hip replacement", "Spine surgery", "Fractures", "Ligament surgeries"] },
  { icon: Brain, title: "Neurological Physiotherapy", items: ["Stroke recovery", "Paralysis", "Parkinson's disease", "Bell's palsy"] },
  { icon: Activity, title: "Sports Injury Rehabilitation", items: ["ACL injuries", "Muscle strains", "Tennis elbow", "Shoulder injuries"] },
  { icon: Accessibility, title: "Geriatric Physiotherapy", items: ["Balance training", "Mobility enhancement", "Fall prevention"] },
  { icon: Baby, title: "Pediatric Physiotherapy", items: ["Developmental delays", "Cerebral palsy", "Coordination difficulties"] },
];

const whyChoose = [
  { icon: BadgeCheck, title: "Certified & Experienced", text: "Qualified physiotherapists (BPT, MIAP) with clinical expertise." },
  { icon: HeartHandshake, title: "One-on-One Sessions", text: "Personalized treatment, undivided attention every visit." },
  { icon: HomeIcon, title: "Convenient Home Visits", text: "No travel — care delivered to your doorstep across Hyderabad." },
  { icon: Activity, title: "Faster Recovery", text: "Familiar surroundings accelerate healing and consistency." },
  { icon: Clock, title: "Flexible Timings", text: "Morning, evening and weekend slots that fit your routine." },
  { icon: Wallet, title: "Affordable Plans", text: "Transparent pricing with tailored treatment packages." },
  { icon: ShieldCheck, title: "Hygiene & Safety", text: "Strict protocols and sterilized equipment on every visit." },
];

const conditions = [
  "Back pain", "Neck pain", "Knee pain", "Sciatica", "Arthritis", "Stroke rehabilitation",
  "Paralysis", "Sports injuries", "Frozen shoulder", "Parkinson's disease", "Muscle weakness", "Mobility issues",
];

const benefits = [
  "No travel stress", "Comfortable recovery environment", "Personalized attention",
  "Family involvement", "Reduced infection exposure", "Better consistency in treatment",
];

const testimonials = [
  { name: "Ravi Kumar", text: "Excellent physiotherapy service at home. My mother recovered well after knee replacement surgery.", role: "Son of patient" },
  { name: "Sneha Reddy", text: "Professional therapist, punctual service, and very effective treatment for my back pain.", role: "Verified patient" },
  { name: "Suresh Rao", text: "Highly recommended for elderly physiotherapy care at home. Truly caring team.", role: "Family member" },
];

const faqs = [
  { q: "How long is each physiotherapy session?", a: "Each home session typically lasts 45–60 minutes, depending on your condition and treatment plan." },
  { q: "Do you provide physiotherapy across Hyderabad?", a: "Yes, we cover all major areas of Hyderabad including Gachibowli, Madhapur, Banjara Hills, Kukatpally, Secunderabad, LB Nagar and more." },
  { q: "Can elderly patients benefit from home physiotherapy?", a: "Absolutely. Home care eliminates travel risks, offers a comfortable environment and enables family-supported recovery — ideal for elderly patients." },
  { q: "Do you provide post-surgery rehabilitation?", a: "Yes. We specialize in post-operative rehab for knee/hip replacement, spine surgery, fractures and ligament repairs." },
  { q: "How do I book a physiotherapy session?", a: "Click 'Book Appointment', call 8309299952, or message us on WhatsApp. We'll confirm a visit within an hour." },
];

function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#why-us", label: "Why Us" },
    { href: "#how", label: "How It Works" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];

  const handleContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!String(data.get("name")).trim() || !String(data.get("phone")).trim()) {
      toast.error("Name and phone are required.");
      return;
    }
    toast.success("Thank you! We'll get back to you shortly.");
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/85 backdrop-blur-md shadow-soft border-b border-border" : "bg-transparent"}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center text-primary-foreground shadow-soft">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className={`font-display font-bold text-base sm:text-lg ${scrolled ? "text-foreground" : "text-white"}`}>Physiotherapy @ Home</div>
              <div className={`text-[10px] uppercase tracking-widest ${scrolled ? "text-primary" : "text-white/80"}`}>Hyderabad</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={`text-sm font-medium transition-colors hover:text-primary ${scrolled ? "text-foreground" : "text-white/90"}`}>{l.label}</a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-2">
            <Button asChild variant="ghost" className={scrolled ? "" : "text-white hover:bg-white/10 hover:text-white"}>
              <a href={`tel:${PHONE}`}><Phone className="h-4 w-4" /> {PHONE}</a>
            </Button>
            <Button onClick={() => setBookingOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Calendar className="h-4 w-4" /> Book Visit
            </Button>
          </div>
          <button className={`lg:hidden p-2 rounded-md ${scrolled ? "text-foreground" : "text-white"}`} onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden bg-background border-t border-border animate-reveal">
            <div className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="py-2 text-sm font-medium text-foreground hover:text-primary">{l.label}</a>
              ))}
              <div className="flex gap-2 pt-2">
                <Button asChild variant="outline" className="flex-1"><a href={`tel:${PHONE}`}><Phone className="h-4 w-4" />Call</a></Button>
                <Button onClick={() => { setMenuOpen(false); setBookingOpen(true); }} className="flex-1 bg-primary text-primary-foreground"><Calendar className="h-4 w-4" />Book</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Physiotherapist treating elderly patient at home in Hyderabad"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-32 lg:pb-28 w-full">
          <div className="max-w-2xl text-white animate-reveal">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-white mb-6">
              <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
              <span>Trusted by 500+ families in Hyderabad</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-[1.05]">
              Expert Physiotherapy <span className="text-primary-foreground/95 underline decoration-primary decoration-4 underline-offset-8">at Home</span> in Hyderabad
            </h1>
            <p className="mt-6 text-lg text-white/90 max-w-xl">
              Recover safely and comfortably with professional physiotherapy services delivered right to your doorstep — personalized one-on-one care, every visit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => setBookingOpen(true)} className="h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-elevated">
                <Calendar className="h-5 w-5" /> Book Appointment
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 bg-white/10 text-white border-white/40 hover:bg-white hover:text-primary">
                <a href={`tel:${PHONE}`}><Phone className="h-5 w-5" /> Call Now</a>
              </Button>
              <Button asChild size="lg" className="h-12 px-6 bg-[oklch(0.66_0.18_150)] hover:bg-[oklch(0.6_0.18_150)] text-white">
                <a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
              {[
                { icon: BadgeCheck, label: "Certified Physios" },
                { icon: HomeIcon, label: "Home Visits" },
                { icon: Clock, label: "Flexible Timings" },
                { icon: HeartHandshake, label: "Personalized Care" },
              ].map((b) => (
                <div key={b.label} className="glass rounded-xl px-3 py-3 flex items-center gap-2 text-white text-sm">
                  <b.icon className="h-4 w-4 text-primary-foreground" />
                  <span className="font-medium">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING CONTACT BAR (desktop) */}
      <div className="fixed right-4 bottom-24 z-40 hidden sm:flex flex-col gap-3">
        <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="h-14 w-14 rounded-full bg-[oklch(0.66_0.18_150)] text-white grid place-items-center shadow-elevated animate-pulse-ring hover:scale-105 transition-transform">
          <MessageCircle className="h-6 w-6" />
        </a>
        <a href={`tel:${PHONE}`} aria-label="Call" className="h-14 w-14 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-elevated hover:scale-105 transition-transform">
          <Phone className="h-6 w-6" />
        </a>
      </div>
      {/* Mobile sticky bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-background/95 backdrop-blur border-t border-border p-2 grid grid-cols-3 gap-2">
        <Button asChild size="sm" variant="outline"><a href={`tel:${PHONE}`}><Phone className="h-4 w-4" />Call</a></Button>
        <Button asChild size="sm" className="bg-[oklch(0.66_0.18_150)] text-white hover:bg-[oklch(0.6_0.18_150)]"><a href={WHATSAPP}><MessageCircle className="h-4 w-4" />WhatsApp</a></Button>
        <Button size="sm" onClick={() => setBookingOpen(true)} className="bg-primary text-primary-foreground"><Calendar className="h-4 w-4" />Book</Button>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <img src={aboutImg} alt="Physiotherapist assisting patient at home" width={1280} height={960} loading="lazy" className="rounded-3xl shadow-elevated w-full h-auto object-cover" />
              <div className="absolute -bottom-6 -right-4 sm:-right-6 glass rounded-2xl p-4 shadow-card flex items-center gap-3 max-w-[260px]">
                <img src={therapistImg} alt="Vennela Divya, Physiotherapist" width={64} height={64} loading="lazy" className="h-14 w-14 rounded-full object-cover ring-2 ring-primary" />
                <div className="text-sm leading-tight">
                  <div className="font-display font-bold text-foreground">Vennela Divya</div>
                  <div className="text-muted-foreground text-xs">BPT, MIAP · 2+ yrs experience</div>
                  <div className="flex gap-0.5 mt-1">{[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-primary text-primary" />)}</div>
                </div>
              </div>
            </div>
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">About Us</span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Trusted Home Physiotherapy Services in Hyderabad</h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>We are dedicated to helping patients regain mobility, reduce pain, and improve quality of life through expert physiotherapy care at home. Our experienced physiotherapists provide one-on-one treatment tailored to your condition, goals, and recovery stage.</p>
                <p>Whether you are recovering after surgery, managing chronic pain, recovering from a stroke, or seeking elderly rehabilitation support, our team ensures safe, effective, and compassionate care — without the hassle of travelling to a clinic.</p>
                <p>Our mission is simple — to make quality physiotherapy <span className="text-foreground font-semibold">accessible, convenient, and result-oriented</span> for every patient across Hyderabad.</p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { n: "2+", l: "Years Experience" },
                  { n: "500+", l: "Happy Patients" },
                  { n: "1500+", l: "Home Visits" },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl bg-card border border-border p-4 text-center shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-primary">{s.n}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <GraduationCap className="h-4 w-4 text-primary" />
                <span>Certified by Indian Association of Physiotherapists (MIAP)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">Our Services</span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Comprehensive Physiotherapy at Home</h2>
            <p className="mt-4 text-muted-foreground">Specialized programs designed to restore mobility, strength and confidence — all delivered in the comfort of your home.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="group relative rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all overflow-hidden">
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary-soft opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="h-12 w-12 rounded-xl bg-primary-soft text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {s.items.map((i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">Why Choose Us</span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Care That Feels Like Family</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChoose.map((w, i) => (
              <div key={w.title} className={`rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-elevated hover:border-primary transition-all ${i === 0 ? "lg:row-span-2 lg:bg-gradient-primary lg:text-primary-foreground lg:border-transparent" : ""}`}>
                <div className={`h-11 w-11 rounded-xl grid place-items-center ${i === 0 ? "lg:bg-white/15 lg:text-white bg-primary-soft text-primary" : "bg-primary-soft text-primary"}`}>
                  <w.icon className="h-5 w-5" />
                </div>
                <h3 className={`mt-4 font-display font-bold text-lg ${i === 0 ? "lg:text-white" : ""}`}>{w.title}</h3>
                <p className={`mt-2 text-sm ${i === 0 ? "lg:text-white/85 text-muted-foreground" : "text-muted-foreground"}`}>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONDITIONS */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">Conditions We Treat</span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Expert Care for Every Condition</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {conditions.map((c) => (
              <div key={c} className="group rounded-xl bg-card border border-border px-4 py-5 text-center shadow-card hover:bg-primary hover:text-primary-foreground hover:border-primary hover:-translate-y-1 transition-all cursor-default">
                <CheckCircle2 className="h-5 w-5 mx-auto mb-2 text-primary group-hover:text-primary-foreground" />
                <div className="font-medium text-sm">{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-20 lg:py-28 bg-gradient-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest text-white/80 uppercase">How It Works</span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-white">Start Recovery in 3 Simple Steps</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6 relative">
            {[
              { n: "01", title: "Book Appointment", text: "Call, WhatsApp, or book online. We'll confirm within an hour." },
              { n: "02", title: "Assessment at Home", text: "Our physio visits you, evaluates your condition, and discusses goals." },
              { n: "03", title: "Personalized Treatment", text: "Receive a tailored plan with measurable, consistent progress." },
            ].map((s) => (
              <div key={s.n} className="relative glass rounded-2xl p-7 text-white hover:-translate-y-1 transition-transform">
                <div className="font-display text-5xl font-bold text-white/30">{s.n}</div>
                <h3 className="mt-2 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/85">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">Benefits</span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Why Home Physiotherapy is Better</h2>
              <p className="mt-4 text-muted-foreground">Healing happens faster in a familiar, comfortable environment — surrounded by the people who love you.</p>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4 shadow-card hover:border-primary transition-colors">
                    <div className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium pt-1.5">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <img src={benefitsImg} alt="Home physiotherapy benefits" width={1280} height={960} loading="lazy" className="rounded-3xl shadow-elevated w-full h-auto object-cover" />
              <div className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-3 shadow-card flex items-center gap-2 animate-float">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground grid place-items-center"><HeartHandshake className="h-4 w-4" /></div>
                <span className="text-sm font-semibold">Family-supported care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">Testimonials</span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Loved by Families Across Hyderabad</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-card border border-border p-7 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all">
                <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}</div>
                <blockquote className="mt-4 text-foreground leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary-soft text-primary grid place-items-center font-bold">{t.name[0]}</div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">FAQ</span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Questions, Answered</h2>
          </div>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border border-border bg-card px-5 shadow-card data-[state=open]:border-primary transition-colors">
                <AccordionTrigger className="text-left font-semibold py-5 hover:no-underline">
                  <span className="flex items-center gap-3"><ChevronDown className="h-4 w-4 text-primary shrink-0 hidden" />{f.q}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-primary text-primary-foreground p-10 sm:p-14 lg:p-20 shadow-elevated">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Start Your Recovery Journey Today</h2>
              <p className="mt-4 text-white/90 text-lg">Book a session and our certified physiotherapist will be at your doorstep — across Hyderabad.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-12 px-6 bg-white text-primary hover:bg-white/90">
                  <a href={`tel:${PHONE}`}><Phone className="h-5 w-5" /> Call Now</a>
                </Button>
                <Button asChild size="lg" className="h-12 px-6 bg-[oklch(0.66_0.18_150)] hover:bg-[oklch(0.6_0.18_150)] text-white">
                  <a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
                </Button>
                <Button size="lg" onClick={() => setBookingOpen(true)} className="h-12 px-6 bg-foreground text-background hover:bg-foreground/90">
                  <Calendar className="h-5 w-5" /> Book Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">Contact</span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Get in Touch</h2>
              <p className="mt-4 text-muted-foreground">We respond within an hour. Reach out via call, WhatsApp, or fill the form — we're here to help.</p>

              <div className="mt-8 space-y-4">
                <a href={`tel:${PHONE}`} className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-card hover:border-primary transition-colors">
                  <div className="h-12 w-12 rounded-xl bg-primary-soft text-primary grid place-items-center"><Phone className="h-5 w-5" /></div>
                  <div><div className="text-xs text-muted-foreground">Call us</div><div className="font-semibold">+91 {PHONE}</div></div>
                </a>
                <a href="mailto:vinneladivya@gmail.com" className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-card hover:border-primary transition-colors">
                  <div className="h-12 w-12 rounded-xl bg-primary-soft text-primary grid place-items-center"><Mail className="h-5 w-5" /></div>
                  <div><div className="text-xs text-muted-foreground">Email</div><div className="font-semibold">vinneladivya@gmail.com</div></div>
                </a>
                <div className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 shadow-card">
                  <div className="h-12 w-12 rounded-xl bg-primary-soft text-primary grid place-items-center"><MapPin className="h-5 w-5" /></div>
                  <div><div className="text-xs text-muted-foreground">Service Area</div><div className="font-semibold">All across Hyderabad</div></div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl overflow-hidden border border-border shadow-card">
                <iframe
                  title="Hyderabad service area"
                  src="https://www.google.com/maps?q=Hyderabad&output=embed"
                  className="w-full h-64"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <form onSubmit={handleContact} className="rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-elevated space-y-5 h-fit">
              <h3 className="font-display text-2xl font-bold">Request a Callback</h3>
              <div className="space-y-2">
                <Label htmlFor="cname">Full name</Label>
                <Input id="cname" name="name" required maxLength={80} placeholder="Your name" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cphone">Phone</Label>
                  <Input id="cphone" name="phone" type="tel" required maxLength={15} placeholder="Mobile number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cemail">Email (optional)</Label>
                  <Input id="cemail" name="email" type="email" maxLength={120} placeholder="you@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cmsg">How can we help?</Label>
                <Textarea id="cmsg" name="message" maxLength={500} rows={4} placeholder="Describe your condition or query..." />
              </div>
              <Button type="submit" className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground">
                Send Message <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background/90 pt-16 pb-24 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl bg-primary grid place-items-center text-primary-foreground"><HeartHandshake className="h-5 w-5" /></div>
                <div className="font-display font-bold text-lg text-white">Physiotherapy @ Home</div>
              </div>
              <p className="mt-4 text-sm text-background/70 leading-relaxed">Expert physiotherapy at home in Hyderabad. Personalized, professional and compassionate care delivered to your doorstep.</p>
            </div>
            <div>
              <h4 className="font-display font-bold text-white">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm text-background/70">
                <li><a href="#about" className="hover:text-primary">About</a></li>
                <li><a href="#services" className="hover:text-primary">Services</a></li>
                <li><a href="#why-us" className="hover:text-primary">Why Us</a></li>
                <li><a href="#testimonials" className="hover:text-primary">Reviews</a></li>
                <li><a href="#contact" className="hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-white">Services</h4>
              <ul className="mt-4 space-y-2 text-sm text-background/70">
                <li>Orthopedic Physiotherapy</li>
                <li>Post-Surgery Rehab</li>
                <li>Neurological Physiotherapy</li>
                <li>Sports Injury Rehab</li>
                <li>Geriatric & Pediatric Care</li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-white">Contact</h4>
              <ul className="mt-4 space-y-2 text-sm text-background/70">
                <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 {PHONE}</li>
                <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> vinneladivya@gmail.com</li>
                <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Hyderabad, India</li>
              </ul>
              <div className="mt-4 text-sm">
                <div className="text-white font-semibold">Vennela Divya</div>
                <div className="text-background/60 text-xs">Physiotherapist · BPT, MIAP</div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-background/60">
            <div>© {new Date().getFullYear()} Physiotherapy @ Home Care. All rights reserved.</div>
            <div>Made with care for patients in Hyderabad.</div>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top" className="fixed bottom-24 sm:bottom-44 left-4 z-40 h-11 w-11 rounded-full bg-foreground text-background grid place-items-center shadow-elevated hover:scale-105 transition-transform">
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
    </div>
  );
}
