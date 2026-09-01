import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { Link } from "react-router-dom";
import { Briefcase, Download, Mail, FileText, CheckCircle2, DollarSign, Clock, TrendingUp, Users, ArrowLeft, ChevronLeft, ChevronRight, ShieldCheck, Globe2, Zap } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
const ibkLogo = "/lovable-uploads/ibk-logo-light.png";
import laptopServices from "@/assets/popup-laptop-services.png";
import slideBranding from "@/assets/popup-slide-branding.png";
import slideMobile from "@/assets/popup-slide-mobile.png";
import slideEcommerce from "@/assets/popup-slide-ecommerce.png";
import slideMarketing from "@/assets/popup-slide-marketing.png";
import slideWebsite from "@/assets/popup-slide-website.png";
import slideStreaming from "@/assets/popup-slide-streaming.png";

const SITE_URL = "https://www.ibkdigitaltech.com";

const SLIDES = [
  { img: laptopServices, name: "All Digital Services", tag: "Full Stack" },
  { img: slideWebsite, name: "Website Development", tag: "Web" },
  { img: slideMobile, name: "Mobile App Development", tag: "App" },
  { img: slideEcommerce, name: "E-Commerce Solutions", tag: "Store" },
  { img: slideBranding, name: "Branding & Logo Design", tag: "Brand" },
  { img: slideMarketing, name: "Digital Marketing", tag: "Marketing" },
  { img: slideStreaming, name: "Streaming Platforms", tag: "Stream" },
];

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  age: string;
  occupation: string;
  experience: string;
  socialReach: string;
  payoutMethod: string;
  motivation: string;
  agree: boolean;
};

const initial: FormData = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  age: "",
  occupation: "",
  experience: "",
  socialReach: "",
  payoutMethod: "M-PESA",
  motivation: "",
  agree: false,
};

const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const generatePdf = async (data: FormData): Promise<Blob> => {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // Watermark logo (large, center, faded)
  try {
    const logoImg = await loadImage(ibkLogo);
    const wmSize = 320;
    // @ts-ignore - jsPDF supports GState
    const gs = (doc as any).GState ? new (doc as any).GState({ opacity: 0.06 }) : null;
    if (gs) (doc as any).setGState(gs);
    doc.addImage(logoImg, "PNG", (pageW - wmSize) / 2, (pageH - wmSize) / 2, wmSize, wmSize);
    if (gs) (doc as any).setGState(new (doc as any).GState({ opacity: 1 }));
  } catch {}

  // Watermark QR (corner, faded)
  const qrDataUrl = await QRCode.toDataURL(SITE_URL, { margin: 1, width: 400 });
  try {
    const gs = (doc as any).GState ? new (doc as any).GState({ opacity: 0.08 }) : null;
    if (gs) (doc as any).setGState(gs);
    doc.addImage(qrDataUrl, "PNG", pageW / 2 - 110, pageH / 2 + 80, 220, 220);
    if (gs) (doc as any).setGState(new (doc as any).GState({ opacity: 1 }));
  } catch {}

  // Header bar
  doc.setFillColor(0, 120, 212);
  doc.rect(0, 0, pageW, 80, "F");
  try {
    const logoImg = await loadImage(ibkLogo);
    doc.addImage(logoImg, "PNG", 28, 14, 52, 52);
  } catch {}
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("iBK Digital Tech", 96, 38);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Online Client Hunter — Application Form", 96, 56);

  // QR top right (sharp)
  doc.addImage(qrDataUrl, "PNG", pageW - 110, 12, 70, 70);
  doc.setFontSize(8);
  doc.text("Scan: ibkdigitaltech.com", pageW - 110, 90);

  // Body
  doc.setTextColor(20, 20, 20);
  let y = 130;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Applicant Details", 40, y);
  y += 8;
  doc.setDrawColor(0, 120, 212);
  doc.setLineWidth(1);
  doc.line(40, y, pageW - 40, y);
  y += 22;

  const rows: [string, string][] = [
    ["Full Name", data.fullName],
    ["Email", data.email],
    ["Phone / WhatsApp", data.phone],
    ["Country", data.country],
    ["City", data.city],
    ["Age", data.age],
    ["Occupation", data.occupation],
    ["Sales / Marketing Experience", data.experience],
    ["Social / Network Reach", data.socialReach],
    ["Preferred Payout", data.payoutMethod],
  ];

  doc.setFontSize(11);
  rows.forEach(([k, v]) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(60, 60, 60);
    doc.text(`${k}:`, 40, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(20, 20, 20);
    const lines = doc.splitTextToSize(v || "—", pageW - 220);
    doc.text(lines, 220, y);
    y += Math.max(18, lines.length * 14);
  });

  y += 10;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(0, 120, 212);
  doc.text("Motivation / Why Hire You", 40, y);
  y += 6;
  doc.line(40, y, pageW - 40, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 20);
  doc.setFontSize(11);
  const motiv = doc.splitTextToSize(data.motivation || "—", pageW - 80);
  doc.text(motiv, 40, y);
  y += motiv.length * 14 + 24;

  // Agreement block
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(0, 120, 212);
  doc.text("Declaration", 40, y);
  y += 16;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  const decl = doc.splitTextToSize(
    "We hereby apply for the Online Client Hunter role at iBK Digital Tech and agree to earn 30% commission per successful referred and paid project. We confirm all information provided is true. Payouts will be released the moment the referred client pays their project deposit.",
    pageW - 80
  );
  doc.text(decl, 40, y);
  y += decl.length * 12 + 20;

  doc.setFontSize(10);
  doc.text(`Signed (typed): ${data.fullName || "—"}`, 40, y);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, pageW - 200, y);

  // Footer
  doc.setFillColor(245, 245, 245);
  doc.rect(0, pageH - 50, pageW, 50, "F");
  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  doc.text("iBK Digital Tech · Coast, Kenya · +254 757 033 657 · ibrahktech@gmail.com", 40, pageH - 28);
  doc.text(SITE_URL, pageW - 40, pageH - 28, { align: "right" });

  return doc.output("blob");
};

const Apply = () => {
  const [form, setForm] = useState<FormData>(initial);
  const [generating, setGenerating] = useState(false);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 3200);
    return () => clearInterval(t);
  }, []);



  const set = <K extends keyof FormData>(k: K, v: FormData[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error("Please fill in name, email and phone.");
      return false;
    }
    if (!form.agree) {
      toast.error("Please accept the declaration.");
      return false;
    }
    return true;
  };

  const handleGenerate = async () => {
    if (!validate()) return;
    setGenerating(true);
    try {
      const blob = await generatePdf(form);
      setPdfBlob(blob);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `iBK-Client-Hunter-Application-${form.fullName.replace(/\s+/g, "_")}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("PDF generated and downloaded.");
    } catch (e) {
      console.error(e);
      toast.error("Could not generate PDF. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const sendViaWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi iBK Digital Tech,\n\nI'd like to apply for the Online Client Hunter role.\n\nName: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCountry: ${form.country}, ${form.city}\n\nMy filled PDF application has just been downloaded — We will attach it here in WhatsApp. Please confirm receipt.`
    );
    window.open(`https://wa.me/254757033657?text=${text}`, "_blank");
  };

  const sendViaEmail = () => {
    const subject = encodeURIComponent("Online Client Hunter Application — " + (form.fullName || ""));
    const body = encodeURIComponent(
      `Hi iBK Digital Tech,\n\nPlease find attached our Online Client Hunter application PDF (downloaded from your site).\n\nName: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCountry: ${form.country}, ${form.city}\nPreferred Payout: ${form.payoutMethod}\n\nMotivation:\n${form.motivation}\n\nKind regards,\n${form.fullName}`
    );
    window.open(`mailto:ibrahktech@gmail.com?subject=${subject}&body=${body}`, "_blank");
  };

  const inputCls =
    "w-full h-11 px-3 bg-white border border-black/20 rounded-sm text-sm text-[#1a1a1a] focus:outline-none focus:border-[#0078D4] focus:ring-2 focus:ring-[#0078D4]/20 transition";
  const labelCls = "block text-xs font-bold uppercase tracking-wider text-black/65 mb-1.5";

  return (
    <div
      className="min-h-screen bg-white text-[#101828] dark:bg-[#0b1220] dark:text-white"
      style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
    >
      {/* ===== Top bar ===== */}
      <header className="sticky top-0 z-50 h-14 bg-gradient-to-r from-[#0078D4] via-[#106EBE] to-[#005A9E] border-b border-black/30 shadow-lg">
        <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between gap-3">
          <Link to="/home" className="inline-flex items-center gap-2 h-9 px-3 bg-white/15 hover:bg-white/25 border border-white/25 rounded-sm text-xs font-bold transition">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to site
          </Link>
          <div className="flex items-center gap-2 min-w-0">
            <img src={ibkLogo} alt="iBK Digital Tech" className="h-8 w-auto object-contain" />
            <span className="hidden sm:block text-sm font-bold tracking-tight truncate">
              Careers · Online Client Hunter
            </span>
          </div>
          <a
            href="#application-form"
            className="inline-flex items-center gap-1.5 h-9 px-3 bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-wider rounded-sm hover:brightness-95 transition"
          >
            <FileText className="h-3.5 w-3.5" /> Apply
          </a>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#001a5c] via-tech-navy to-[#000a2e] border-b border-white/10">
        <img
          src="/lovable-uploads/booking-hero-slide.jpg"
          alt="iBK Digital Tech team at work"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001a5c]/95 via-tech-navy/85 to-[#000a2e]/70" aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "48px 48px" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-2 gap-10 items-center">
          {/* Left — copy */}
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] bg-tech-yellow text-tech-navy px-2.5 py-1 rounded-sm mb-4">
              <Briefcase className="h-3 w-3" /> We&apos;re Hiring · Remote · Worldwide
            </div>
            <h1 className="text-3xl md:text-5xl font-black leading-[1.05] tracking-tight">
              Earn <span className="text-tech-yellow">30% Commission</span> as an Online Client Hunter
            </h1>
            <p className="mt-4 text-white/75 text-sm md:text-base leading-relaxed max-w-xl">
              Bring iBK Digital Tech clients and get paid the moment they pay their project deposit.
              Work from anywhere, at your own pace — no experience required.
            </p>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-7 max-w-lg">
              {[
                { icon: DollarSign, value: "30%", label: "Commission" },
                { icon: Clock, value: "Instant", label: "Payout" },
                { icon: TrendingUp, value: "Unlimited", label: "Earnings" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="bg-white/[0.06] border border-white/15 rounded-sm p-3 text-center">
                  <Icon className="h-4 w-4 text-tech-yellow mx-auto mb-1.5" />
                  <div className="text-base md:text-lg font-black leading-none">{value}</div>
                  <div className="text-[10px] text-white/60 uppercase tracking-wide mt-1">{label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-7">
              <a
                href="#application-form"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#0078D4] hover:bg-[#005A9E] text-white text-sm font-bold rounded-sm shadow-lg transition-colors"
              >
                <FileText className="h-4 w-4" /> Start Application
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold rounded-sm transition-colors"
              >
                How It Works
              </a>
            </div>
          </div>

          {/* Right — sliding services showcase */}
          <div className="relative bg-gradient-to-br from-[#eaf1ff] via-white to-[#e6ecff] rounded-md border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
            <div className="relative h-56 sm:h-72 lg:h-80">
              {SLIDES.map((s, i) => (
                <img
                  key={i}
                  src={s.img}
                  alt={s.name}
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ease-out ${
                    i === slide ? "opacity-100" : "opacity-0"
                  }`}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-[#0078D4] text-white px-2 py-1 rounded-sm">
              Services You Can Sell
            </div>
            <div className="absolute top-3 right-3 flex gap-1">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${i === slide ? "w-5 bg-[#0078D4]" : "w-1.5 bg-black/25 hover:bg-black/40"}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
              <div className="bg-black/75 text-white text-xs font-bold px-3 py-1.5 rounded-sm truncate">
                {SLIDES[slide].name}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)}
                  className="w-7 h-7 bg-white/95 hover:bg-white text-[#0078D4] rounded-sm flex items-center justify-center shadow"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setSlide((s) => (s + 1) % SLIDES.length)}
                  className="w-7 h-7 bg-white/95 hover:bg-white text-[#0078D4] rounded-sm flex items-center justify-center shadow"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section id="how-it-works" className="bg-[#f4f7fb] border-b border-black/10 dark:bg-[#0b1220] dark:border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-2">How It Works</h2>
          <p className="text-black/60 dark:text-white/60 text-sm mb-8 max-w-2xl">
            Four simple steps between your network and your next payout.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, t: "Refer a client", d: "Anyone who needs a website, app, branding or any iBK service." },
              { icon: Zap, t: "We close & deliver", d: "Our team handles the pitch, design and delivery end-to-end." },
              { icon: DollarSign, t: "You earn 30%", d: "Your commission is calculated on the full project value." },
              { icon: Clock, t: "Instant payout", d: "Paid the moment the client's deposit lands. No waiting." },
            ].map(({ icon: Icon, t, d }, i) => (
              <div key={t} className="bg-white border border-black/10 shadow-sm dark:bg-white/[0.05] dark:border-white/12 dark:shadow-none rounded-sm p-5 hover:border-[#0078D4]/60 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-[#0078D4] text-white flex items-center justify-center rounded-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-3xl font-black text-black/10 dark:text-white/10">0{i + 1}</span>
                </div>
                <h3 className="font-bold text-base mb-1">{t}</h3>
                <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 bg-tech-yellow/15 dark:bg-tech-yellow/10 border-l-4 border-tech-yellow px-5 py-4 text-sm leading-relaxed text-black/80 dark:text-white/85">
              <strong className="text-[#a37800] dark:text-tech-yellow">NOTE:</strong> You get paid <strong>immediately</strong> the client pays their project deposit — no waiting, no delays. The more clients you bring, the more you earn.
            </div>
            <div className="bg-white border border-black/10 shadow-sm dark:bg-white/[0.05] dark:border-white/12 dark:shadow-none rounded-sm px-5 py-4">
              <div className="flex items-center gap-2 mb-1.5">
                <Globe2 className="h-4 w-4 text-[#0078D4] dark:text-[#4aa3ff]" />
                <span className="text-xs font-bold uppercase tracking-wider">Who Can Apply</span>
              </div>
              <p className="text-xs text-black/65 dark:text-white/65 leading-relaxed">
                Students, freelancers, marketers, social media users — anyone with a network. Payouts via M-PESA, Bank, Binance or PayPal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Application form ===== */}
      <main id="application-form" className="bg-white dark:bg-[#0b1220] scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
          <div className="bg-white rounded-md border border-black/15 shadow-[0_14px_40px_rgba(0,0,0,0.12)] dark:border-black/20 dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="bg-gradient-to-r from-[#0078D4] to-[#005A9E] px-5 md:px-8 py-5 text-white">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] bg-white/20 px-2 py-0.5 rounded-sm mb-2">
                <FileText className="h-3 w-3" /> Application Form
              </div>
              <h2 className="text-xl md:text-2xl font-bold leading-tight">
                Complete this form to generate your branded PDF application
              </h2>
              <p className="text-sm text-white/80 mt-1">
                Your PDF carries the iBK logo, watermark and QR code. Send it to us via WhatsApp or Email.
              </p>
            </div>

            <div className="px-5 md:px-8 py-7 text-[#1a1a1a]">


              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleGenerate();
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Full Name *</label>
                    <input className={inputCls} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} required />
                  </div>
                  <div>
                    <label className={labelCls}>Email *</label>
                    <input type="email" className={inputCls} value={form.email} onChange={(e) => set("email", e.target.value)} required />
                  </div>
                  <div>
                    <label className={labelCls}>Phone / WhatsApp *</label>
                    <input className={inputCls} value={form.phone} onChange={(e) => set("phone", e.target.value)} required />
                  </div>
                  <div>
                    <label className={labelCls}>Age</label>
                    <input className={inputCls} value={form.age} onChange={(e) => set("age", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls}>Country</label>
                    <input className={inputCls} value={form.country} onChange={(e) => set("country", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls}>City</label>
                    <input className={inputCls} value={form.city} onChange={(e) => set("city", e.target.value)} />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Occupation / Profession</label>
                    <input className={inputCls} value={form.occupation} onChange={(e) => set("occupation", e.target.value)} placeholder="e.g. Student, Freelancer, Marketer" />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Sales / Marketing Experience</label>
                    <input className={inputCls} value={form.experience} onChange={(e) => set("experience", e.target.value)} placeholder="e.g. 2 years selling SaaS, or None — willing to learn" />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Social / Network Reach</label>
                    <input className={inputCls} value={form.socialReach} onChange={(e) => set("socialReach", e.target.value)} placeholder="e.g. 5K Instagram followers, WhatsApp groups, etc." />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Preferred Payout Method</label>
                    <select className={inputCls} value={form.payoutMethod} onChange={(e) => set("payoutMethod", e.target.value)}>
                      <option>M-PESA</option>
                      <option>Bank Transfer</option>
                      <option>Binance (USDT)</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Why should we hire you?</label>
                    <textarea
                      className="w-full min-h-[110px] px-3 py-2.5 bg-white border border-black/20 rounded-sm text-sm text-[#1a1a1a] focus:outline-none focus:border-[#0078D4] focus:ring-2 focus:ring-[#0078D4]/20 transition resize-y"
                      value={form.motivation}
                      onChange={(e) => set("motivation", e.target.value)}
                      placeholder="Tell us briefly about yourself, your network, and how you plan to bring clients."
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-sm bg-[#f3f6fb] border border-[#0078D4]/20 rounded-sm p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.agree}
                    onChange={(e) => set("agree", e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#0078D4]"
                  />
                  <span className="text-black/80 leading-relaxed">
                    We agree to the 30% commission terms and confirm the information provided is true. We understand payouts are released the moment the referred client pays their project deposit.
                  </span>
                </label>

                <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-black/10">
                  <button
                    type="submit"
                    disabled={generating}
                    className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 bg-[#0078D4] hover:bg-[#005A9E] disabled:opacity-60 text-white text-sm font-bold rounded-sm shadow-sm transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    {generating ? "Generating PDF…" : "Generate & Download PDF"}
                  </button>
                  <button
                    type="button"
                    onClick={sendViaWhatsApp}
                    disabled={!form.fullName}
                    className="sm:flex-none inline-flex items-center justify-center gap-2 h-11 px-4 bg-[#25D366] hover:bg-[#1fb855] disabled:opacity-60 text-white text-sm font-bold rounded-sm shadow-sm transition-colors"
                  >
                    <SiWhatsapp className="h-4 w-4" />
                    Send via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={sendViaEmail}
                    disabled={!form.fullName}
                    className="sm:flex-none inline-flex items-center justify-center gap-2 h-11 px-4 bg-white border border-black/25 hover:bg-[#f3f6fb] disabled:opacity-60 text-[#1a1a1a] text-sm font-bold rounded-sm transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email
                  </button>
                </div>

                {pdfBlob && (
                  <div className="flex items-start gap-2 bg-[#e8f5e9] border-l-4 border-[#25D366] px-4 py-3 text-sm rounded-sm">
                    <CheckCircle2 className="h-4 w-4 text-[#25D366] mt-0.5 shrink-0" />
                    <span className="text-black/80">
                      PDF ready. After downloading, attach it in WhatsApp or your email when sending it to us.
                    </span>
                  </div>
                )}
              </form>
            </div>

            <div className="h-9 bg-[#f3f3f3] border-t border-black/15 px-4 flex items-center justify-between text-[11px] text-black/55">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-[#0078D4]" /> Secure · Watermarked PDF · QR Verified</span>
              <span className="hidden sm:inline">iBK Careers · Application</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#0b1220] border-t border-white/10 text-center py-8 px-4 dark:bg-[#070d18]">
        <img src={ibkLogo} alt="iBK Digital Tech" className="h-9 w-auto object-contain mx-auto mb-3 opacity-80" />
        <p className="text-xs text-white/50">
          © iBK Digital Tech · Coast, Kenya · <a href="https://www.ibkdigitaltech.com" className="hover:text-tech-yellow">www.ibkdigitaltech.com</a>
        </p>
      </footer>
    </div>

  );
};

export default Apply;
