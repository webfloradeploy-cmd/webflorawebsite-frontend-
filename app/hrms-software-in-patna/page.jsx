"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageSquare,
  Shield,
  Users,
  Clock,
  Calculator,
  Award,
  Building2,
  ChevronDown,
  Check,
  Star,
  RefreshCw,
  Send,
  AlertCircle,
  FileText,
  Smartphone,
  Laptop,
  Briefcase,
  Zap,
  Database,
  Lock,
  Calendar,
  Layers,
  Server,
  Activity,
  GraduationCap,
  Factory,
  ShoppingBag,
  Home,
  QrCode,
  Fingerprint,
  Camera,
  MapPin,
  TrendingUp,
  X,
  Sparkles,
  BarChart3,
  Download,
  Receipt,
  Globe,
  ChevronRight,
} from "lucide-react";

import { hrmsCaseStudies } from "../../src/data/hrms-case-studies";
import { hrmsTestimonials } from "../../src/data/hrms-testimonials";
import { hrmsPricingConfig } from "../../src/data/hrms-pricing";
import { hrmsFaqData } from "../../src/data/hrms-faq";
import ClientMarquee from "../Components/ClientMarquee";
import API_BASE_URL from "../config";
import RelatedSoftwareSection from "../Components/RelatedSoftwareSection";

/* ─────────────────────────────────────────────────────────────────
   ANIMATED HRMS DASHBOARD MOCKUP (Hero Right Panel)
───────────────────────────────────────────────────────────────── */
const PUNCHES_FEED = [
  { name: "Aman Sinha", dept: "Sales", time: "09:12 AM", mode: "GPS", loc: "Boring Rd" },
  { name: "Priya Kumari", dept: "HR", time: "09:15 AM", mode: "Face", loc: "Kiosk 01" },
  { name: "Rahul Dev", dept: "Finance", time: "09:21 AM", mode: "QR", loc: "Desk 3" },
  { name: "Neha Verma", dept: "Admin", time: "09:28 AM", mode: "Bio", loc: "Main Gate" },
];

const HrmsDashboardMockup = () => {
  const [visiblePunch, setVisiblePunch] = useState(0);
  const [payProgress, setPayProgress] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => setVisiblePunch((p) => (p + 1) % PUNCHES_FEED.length), 2200);
    const t2 = setInterval(() => setPayProgress((p) => (p >= 100 ? 0 : p + 2)), 80);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  const modeColor = { GPS: "text-blue-400", Face: "text-emerald-400", QR: "text-orange-400", Bio: "text-purple-400" };

  return (
    <div className="relative w-full">
      {/* Glow behind card */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-[#FF3B00]/30 via-orange-500/10 to-blue-500/10 rounded-[3rem] opacity-40 blur-3xl pointer-events-none" />

      <div className="relative rounded-3xl bg-[#0A0A0A]/95 border border-white/10 p-5 sm:p-6 shadow-[0_30px_80px_rgba(0,0,0,0.9)] backdrop-blur-2xl space-y-4 overflow-hidden">

        {/* Chrome bar */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
            </div>
            <div className="flex items-center gap-2 ml-1">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#FF3B00] to-orange-600 flex items-center justify-center text-white font-black text-[10px] shadow-md shadow-[#FF3B00]/30">
                WF
              </div>
              <div>
                <div className="text-[11px] font-bold text-white leading-tight">Webflora HRMS</div>
                <div className="text-[9px] text-neutral-500 font-mono">Patna Hub · Shift A</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[9px] font-mono font-bold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            LIVE SYNC
          </div>
        </div>

        {/* Attendance stats row */}
        <div className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.06] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <Clock size={11} className="text-[#FF3B00]" /> Today&apos;s Attendance
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-400">94.6% Present</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: "142", label: "Present", color: "text-emerald-400", bg: "bg-emerald-500/8" },
              { val: "6", label: "On Leave", color: "text-amber-400", bg: "bg-amber-500/8" },
              { val: "2", label: "Late", color: "text-rose-400", bg: "bg-rose-500/8" },
            ].map((s) => (
              <div key={s.label} className={`text-center p-2 rounded-xl ${s.bg} border border-white/[0.05]`}>
                <div className={`text-lg font-black font-mono ${s.color}`}>{s.val}</div>
                <div className="text-[9px] text-neutral-500 font-mono">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Live punch stream */}
          <AnimatePresence mode="wait">
            <motion.div
              key={visiblePunch}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between p-2 rounded-lg bg-black/40 border border-white/[0.05] text-[10px] font-mono"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-neutral-300 truncate max-w-[130px]">
                  {PUNCHES_FEED[visiblePunch].name} · {PUNCHES_FEED[visiblePunch].dept}
                </span>
              </div>
              <span className={`${modeColor[PUNCHES_FEED[visiblePunch].mode]} shrink-0`}>
                {PUNCHES_FEED[visiblePunch].time} {PUNCHES_FEED[visiblePunch].mode}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Payroll Engine */}
        <div className="p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.06] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <Calculator size={11} className="text-emerald-400" /> Payroll Engine
            </span>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">Bihar Rules</span>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl font-black text-white font-mono">₹18,45,200</div>
            <div className="text-[9px] text-neutral-500 font-mono">Total Net Salary</div>
          </div>
          {/* Pay progress bar */}
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF3B00] to-orange-400 rounded-full"
              style={{ width: `${payProgress}%` }}
            />
          </div>
          <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-neutral-400">
            <div className="p-1.5 rounded-lg bg-black/40 border border-white/[0.05] flex justify-between">
              <span>EPF 12%</span><span className="text-white font-bold">₹1,42,800</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/40 border border-white/[0.05] flex justify-between">
              <span>ESIC 0.75%</span><span className="text-white font-bold">₹34,600</span>
            </div>
          </div>
        </div>

        {/* Quick action strip */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#FF3B00]/15 to-transparent border border-[#FF3B00]/20">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-[#FF3B00]/90 text-white flex items-center justify-center">
              <Download size={11} />
            </div>
            <span className="text-[10px] font-bold text-white">Tally ECR Export Ready</span>
          </div>
          <span className="text-[9px] font-mono text-orange-400">1-Click →</span>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────────────────────────── */
export default function HrmsSoftwarePatnaPage() {
  const [activeIndustryTab, setActiveIndustryTab] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessType: "Corporate Office / IT",
    employeeCount: "21 - 50 employees",
    message: "",
    website: "",
  });
  const [phoneError, setPhoneError] = useState("");
  const [formStatus, setFormStatus] = useState("idle");
  const [formErrorMessage, setFormErrorMessage] = useState("");

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e) => { touchStartX.current = e.targetTouches[0].clientX; };
  const handleTouchMove = (e) => { touchEndX.current = e.targetTouches[0].clientX; };
  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) setActiveTestimonial((p) => p < hrmsTestimonials.length - 1 ? p + 1 : 0);
    if (touchEndX.current - touchStartX.current > 50) setActiveTestimonial((p) => p > 0 ? p - 1 : hrmsTestimonials.length - 1);
  };

  const validateIndianPhone = (p) => /^[6-9]\d{9}$/.test(p.replace(/\D/g, ""));
  const handlePhoneChange = (e) => {
    const v = e.target.value;
    setFormData({ ...formData, phone: v });
    setPhoneError(v && !validateIndianPhone(v) ? "Enter a valid 10-digit Indian number (starts with 6–9)" : "");
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formData.website) { setFormStatus("success"); return; }
    if (!validateIndianPhone(formData.phone)) { setPhoneError("Enter a valid 10-digit Indian number."); return; }
    setFormStatus("submitting"); setFormErrorMessage("");
    try {
      const res = await fetch(`${API_BASE_URL}/api/public/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.name, phone: formData.phone, service: "HRMS Software in Patna", businessType: formData.businessType, employeeCount: formData.employeeCount, message: formData.message }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setFormStatus("success");
      else { setFormStatus("error"); setFormErrorMessage(data.message || "Failed to submit. Please WhatsApp us directly."); }
    } catch {
      setFormStatus("error"); setFormErrorMessage("Network error. Please call or WhatsApp us.");
    }
  };

  const scrollToLeadForm = () => document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });

  /* ── Data ── */
  const industryTabs = [
    { title: "Offices & IT", icon: Briefcase, headline: "Corporate Offices & Tech Teams in Patna", description: "Streamline hybrid workforces, remote developers, and multi-tier department approvals with automated biometric and web logins.", features: ["Hybrid work punch with GPS & IP restrictions", "Multi-level leave approval hierarchies", "Project timesheet logging & productivity tracking", "Automated salary slip delivery on WhatsApp & email"], linkText: "Explore Custom Software", linkUrl: "/it-company-in-patna/software-development-company-in-patna" },
    { title: "Schools & Coaching", icon: GraduationCap, headline: "Educational Institutes & Coaching Hubs in Bihar", description: "Manage faculty biometric punch-ins, substitute teacher allocation, seasonal holiday calendars, and non-teaching staff payroll.", features: ["Teacher & staff biometric attendance sync", "Automated lecture & substitute scheduling", "Coaching batch timing management", "Integration with School ERP systems"], linkText: "Explore School ERP Software", linkUrl: "/school-erp-software" },
    { title: "Hospitals & Clinics", icon: Activity, headline: "Healthcare Centers & Diagnostic Labs in Patna", description: "24/7 rotating duty rosters, emergency on-call doctor payouts, NABH-compliant staff attendance, and nursing shift management.", features: ["24/7 rotational shift & night allowance calculator", "NABH audit-ready staff attendance registers", "Visiting consultant OPD payout tracking", "Seamless sync with Hospital EHR systems"], linkText: "Explore Hospital EHR Software", linkUrl: "/electronic-health-records-software" },
    { title: "Factories & Plants", icon: Factory, headline: "Manufacturing Units in Bihar Industrial Corridor", description: "Built for harsh plant environments, contract labor muster rolls, multi-shift production lines, and overtime computation.", features: ["Overtime (OT) rate calculation & shift allowances", "Contract worker muster roll & contractor billing", "Hardware sync with eSSL & ZKTeco biometric kiosks", "Works 100% offline during factory internet outages"], linkText: "Explore Attendance Management", linkUrl: "/attendance-management-software" },
    { title: "Retail & Stores", icon: ShoppingBag, headline: "Retail Outlets, Wholesalers & Supermarkets", description: "Manage multi-store sales staff, weekend shift rotations, commission incentives, and instant mobile punch-ins across Bihar.", features: ["Store-wise employee roster & transfer tracking", "Sales incentive & commission calculation", "Dynamic QR kiosk check-in at store counters", "Instant WhatsApp alerts for late arrivals"], linkText: "Explore ERP Systems", linkUrl: "/erp-software" },
    { title: "Real Estate & Sales", icon: Home, headline: "Field Sales Reps & Property Agencies", description: "Empower on-the-move field executives across Patna, Gaya, and Muzaffarpur with geo-tagged check-ins and client visit verification.", features: ["GPS location geofencing with live site tagging", "Client meeting visit logs & travel allowance (TA/DA)", "Lead pipeline assignment sync with CRM", "Zero proxy punches via mobile selfie validation"], linkText: "Explore CRM Software", linkUrl: "/crm-software" },
  ];

  const featuresList = [
    { icon: Users, title: "Employee Management", desc: "Centralized employee directory, KYC document vaults, digital service records, asset tracking, and emergency contact registries.", color: "from-blue-500/20 to-blue-500/5", accent: "text-blue-400", border: "border-blue-500/20" },
    { icon: Camera, title: "Attendance (GPS, QR, Face)", desc: "Multi-modal punch support: AI face recognition CCTV, rotating QR kiosk tablets, eSSL biometric hardware, and field GPS geofencing.", color: "from-emerald-500/20 to-emerald-500/5", accent: "text-emerald-400", border: "border-emerald-500/20" },
    { icon: Calendar, title: "Leave Management", desc: "Customizable leave types (CL, SL, EL, Maternity), real-time balances, multi-tier approvals, and automated Loss of Pay (LOP) sync.", color: "from-purple-500/20 to-purple-500/5", accent: "text-purple-400", border: "border-purple-500/20" },
    { icon: Calculator, title: "Payroll & Statutory", desc: "1-click salary slips with automated EPF, ESIC, TDS, and Bihar Professional Tax. Tally ECR export ready.", color: "from-[#FF3B00]/20 to-[#FF3B00]/5", accent: "text-orange-400", border: "border-[#FF3B00]/20" },
    { icon: Users, title: "Recruitment & Onboarding", desc: "Manage resumes, interview stages, digital offer letters, and paperless self-service employee onboarding.", color: "from-cyan-500/20 to-cyan-500/5", accent: "text-cyan-400", border: "border-cyan-500/20" },
    { icon: Smartphone, title: "Self-Service (ESS) Portal", desc: "Mobile and desktop portal to download payslips, submit leave requests, view holiday calendars, and log punches.", color: "from-pink-500/20 to-pink-500/5", accent: "text-pink-400", border: "border-pink-500/20" },
    { icon: BarChart3, title: "Reports & Analytics", desc: "Actionable workforce intelligence: overtime trends, attrition rates, branch payroll comparisons, and government audit-ready ECR exports.", color: "from-amber-500/20 to-amber-500/5", accent: "text-amber-400", border: "border-amber-500/20" },
    { icon: Lock, title: "Role-Based Access", desc: "Granular permissions for Super Admins, HR Managers, Branch Supervisors, and Accountants with immutable audit logs.", color: "from-rose-500/20 to-rose-500/5", accent: "text-rose-400", border: "border-rose-500/20" },
  ];

  const whyBiharNeedsHrms = [
    { icon: "mdi:spreadsheet-remove", title: "Eliminate Payroll Errors", desc: "Manual spreadsheets cause calculation mistakes and delayed salaries. Our engine computes gross, net, deductions, and overtime with 100% precision.", stat: "100%", statLabel: "Accuracy" },
    { icon: "mdi:fingerprint-off", title: "Stop Proxy Attendance", desc: "Biometric face scanning and GPS geofencing across Patna, Gaya, Muzaffarpur, Bhagalpur, and Darbhanga prevent buddy punching forever.", stat: "0%", statLabel: "Proxy Rate" },
    { icon: "mdi:shield-check", title: "Bihar Labor Compliance", desc: "Stay fully compliant with Bihar state labor guidelines, EPF, ESIC, and Professional Tax with one-click exportable ECR files.", stat: "ECR", statLabel: "Export Ready" },
    { icon: "mdi:clock-fast", title: "Save 25+ HR Hours/Month", desc: "Free your HR team from manual attendance reconciliation so they can focus on hiring, culture, and business expansion across Bihar.", stat: "25+", statLabel: "Hours Saved" },
    { icon: "mdi:whatsapp", title: "WhatsApp Payslips", desc: "Distribute password-protected salary slips directly to employees' WhatsApp on salary day. Transparent breakdowns foster high staff retention.", stat: "5★", statLabel: "Staff Trust" },
  ];

  const deliverySteps = [
    { step: "01", icon: "mdi:magnify-scan", title: "Workforce & Policy Discovery", desc: "We analyze your shift timings, branch structures, leave policies, statutory deductions (PF/ESI/PT), and existing biometric hardware.", color: "from-[#FF3B00]/20" },
    { step: "02", icon: "mdi:cog-outline", title: "Architecture & Compliance Setup", desc: "We configure your Webflora HRMS instance: salary structures, designation matrices, approval workflows, and role permissions.", color: "from-blue-500/20" },
    { step: "03", icon: "mdi:lan-connect", title: "Hardware Sync & Deployment", desc: "Connect your eSSL, ZKTeco, or CCTV streams to our edge-caching API. Test live punch feeds, QR kiosks, and GPS mobile apps.", color: "from-emerald-500/20" },
    { step: "04", icon: "mdi:account-group", title: "Staff Onboarding & Trial Run", desc: "Run a parallel 7-day shadow payroll cycle to verify zero discrepancies. Train HR managers, accountants, and team leads.", color: "from-purple-500/20" },
    { step: "05", icon: "mdi:rocket-launch", title: "Go-Live & Local Support", desc: "Switch to 100% automated HR. Enjoy ongoing maintenance, Patna on-premise support visits, and direct WhatsApp engineer assistance.", color: "from-amber-500/20" },
  ];

  const comparisonData = [
    { feature: "Cost Model", webflora: "One-Time Setup / Zero monthly per-user fee", generic: "Perpetual monthly fee per employee — balloons as team grows", advantage: true },
    { feature: "Source Code Ownership", webflora: "100% Full Source Code Handover (Enterprise tier)", generic: "0% Ownership — proprietary lock-in on vendor servers", advantage: true },
    { feature: "Biometric Hardware Sync", webflora: "Plug-and-play with eSSL, ZKTeco, CP Plus CCTV", generic: "Requires expensive proprietary hardware or paid middleware", advantage: true },
    { feature: "Bihar Statutory Rules", webflora: "Pre-configured Bihar PT, EPF, ESIC, TDS formats", generic: "Generic pan-India formulas requiring manual adjustments", advantage: true },
    { feature: "Multi-Branch Management", webflora: "Unlimited branches (Patna, Gaya, Muzaffarpur, etc.)", generic: "Extra subscription tier charged per additional location", advantage: true },
    { feature: "Offline Punch Persistence", webflora: "Local edge caching persists punches during outages", generic: "Cloud-only app fails to record punches when internet drops", advantage: true },
    { feature: "Accounting Integration", webflora: "Direct export to Tally Prime, Marg, and custom ERPs", generic: "Standard CSV exports requiring manual column remapping", advantage: true },
    { feature: "Support & Response", webflora: "Local Patna team — WhatsApp & on-premise visits", generic: "Email tickets with 48–72 hour response lag", advantage: true },
  ];

  /* ── Animation helpers ── */
  const fadeUp = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
  const stagger = { show: { transition: { staggerChildren: 0.1 } } };

  return (
    <main className="min-h-screen bg-[#050505] text-neutral-200 selection:bg-[#FF3B00] selection:text-white relative overflow-x-hidden font-sans">

      {/* ── Ambient glows ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[1100px] h-[650px] rounded-full opacity-[0.13] blur-[160px]" style={{ background: "radial-gradient(circle, #FF3B00 0%, #ff6b3d 40%, transparent 70%)" }} />
        <div className="absolute top-[35%] -left-[15%] w-[700px] h-[700px] rounded-full opacity-[0.07] blur-[180px]" style={{ background: "radial-gradient(circle, #FF3B00 0%, transparent 70%)" }} />
        <div className="absolute top-[70%] -right-[15%] w-[700px] h-[700px] rounded-full opacity-[0.08] blur-[180px]" style={{ background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)" }} />
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1 — HERO
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left */}
          <motion.div
            className="lg:col-span-7 space-y-7 text-left"
            initial="hidden" animate="show" variants={stagger}
          >
            {/* Badges */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 bg-white/[0.05] border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-[#FF3B00] animate-pulse" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-widest text-neutral-300 uppercase">Enterprise HR &amp; Payroll Suite · Patna, Bihar</span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/25 rounded-full px-3 py-1">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span className="text-[11px] font-semibold text-amber-300">5.0 Google · 48+ Reviews in Bihar</span>
              </div>
            </motion.div>

            {/* H1 */}
            <motion.h1 variants={fadeUp} className="text-[2.4rem] sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              HRMS Software<br />
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3B00] via-orange-400 to-amber-400">
                  in Patna, Bihar
                </span>
                <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-[#FF3B00] to-transparent rounded-full opacity-60" />
              </span>
            </motion.h1>

            {/* Sub-heading */}
            <motion.p variants={fadeUp} className="text-lg sm:text-xl text-neutral-300 font-light leading-relaxed max-w-xl">
              Automate <strong className="text-white font-semibold">attendance, leave & payroll</strong> for every branch in Bihar — with biometric sync, WhatsApp payslips &amp; zero per-user SaaS fees.
            </motion.p>

            {/* 3 bullet benefits */}
            <motion.div variants={fadeUp} className="space-y-3">
              {[
                { icon: Shield, text: <><strong className="text-white">Bihar Statutory Payroll:</strong> Auto-compute EPF, ESIC, TDS & Professional Tax — zero formula errors.</> },
                { icon: Camera, text: <><strong className="text-white">Multi-Mode Attendance:</strong> <Link href="/attendance-management-software" className="text-[#FF3B00] hover:underline">Face recognition, eSSL, QR &amp; GPS geofencing</Link> in one dashboard.</> },
                { icon: Receipt, text: <><strong className="text-white">Source Code Ownership:</strong> Full IP handover option. No monthly per-employee billing, ever.</> },
              ].map((b, i) => (
                <div key={i} className="flex items-start gap-3 text-sm sm:text-base text-neutral-200">
                  <div className="w-6 h-6 rounded-full bg-[#FF3B00]/15 border border-[#FF3B00]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <b.icon size={12} className="text-[#FF3B00]" />
                  </div>
                  <span className="leading-relaxed">{b.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                onClick={scrollToLeadForm}
                className="group flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#FF3B00] to-orange-500 hover:from-[#ff4e1a] hover:to-orange-400 text-white rounded-full font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_40px_rgba(255,59,0,0.45)] hover:scale-[1.03] hover:shadow-[0_0_55px_rgba(255,59,0,0.55)] cursor-pointer min-h-[52px]"
              >
                <Sparkles size={16} />
                <span>Book Free Demo</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20an%20HRMS%20demo"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 text-white rounded-full font-semibold text-sm tracking-wide transition-all backdrop-blur-md hover:scale-[1.02] min-h-[52px]"
              >
                <Icon icon="logos:whatsapp-icon" width={18} />
                <span>WhatsApp Us</span>
              </a>
            </motion.div>

            {/* Micro trust strip */}
            <motion.div variants={fadeUp} className="pt-5 border-t border-white/[0.07] flex flex-wrap gap-5 sm:gap-7 text-xs text-neutral-400 font-mono">
              {[
                { icon: Shield, label: "Statutory ECR Ready", color: "text-emerald-400" },
                { icon: Database, label: "Offline Edge Sync", color: "text-blue-400" },
                { icon: Clock, label: "1-Click Salary Slips", color: "text-orange-400" },
                { icon: MapPin, label: "Patna On-Site Support", color: "text-purple-400" },
              ].map((t) => (
                <span key={t.label} className="flex items-center gap-1.5">
                  <t.icon size={13} className={t.color} /> {t.label}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Animated Dashboard */}
          <motion.div
            className="lg:col-span-5 relative w-full"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <HrmsDashboardMockup />
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — TRUST STRIP & MARQUEE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-12 border-y border-white/[0.06] bg-[#030303]/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center pb-10 border-b border-white/[0.06]">
            {[
              { val: "200+", label: "Projects Completed", color: "text-white" },
              { val: "150+", label: "Enterprise Clients", color: "text-white" },
              { val: "5+ Yrs", label: "Engineering Excellence", color: "text-white" },
              { val: "MSME", label: "UDYAM-BR-26-0183379", color: "text-[#FF3B00]" },
            ].map((m) => (
              <div key={m.label} className="space-y-1.5">
                <div className={`text-3xl sm:text-4xl font-black font-mono ${m.color}`}>{m.val}</div>
                <div className="text-[11px] text-neutral-400 font-medium uppercase tracking-wider">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="pt-8">
          <ClientMarquee />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3 — WHAT IS HRMS
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="relative p-8 sm:p-12 lg:p-16 rounded-[2rem] overflow-hidden border border-white/[0.08]"
          style={{ background: "linear-gradient(135deg, rgba(255,59,0,0.07) 0%, rgba(255,255,255,0.02) 50%, rgba(59,130,246,0.05) 100%)" }}
        >
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#FF3B00]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

          <div className="relative space-y-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#FF3B00] uppercase bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              <span>Core Foundation</span> <span className="opacity-40">•</span> <span>Built For Bihar Enterprises</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              What is HRMS Software and Why Does Your Organisation Need It?
            </h2>

            <p className="text-neutral-300 text-base leading-relaxed">
              A Human Resource Management System (HRMS) is a unified digital platform that automates the entire employee lifecycle — from recruitment, biometric punch logging, and leave tracking to payroll disbursal, statutory deductions, and tax compliance. In fast-growing hubs like <strong className="text-white">Patna, Gaya, Muzaffarpur,</strong> and <strong className="text-white">Darbhanga</strong>, businesses juggle disparate attendance registers, Excel salary sheets, and disconnected biometric thumb scanners. Webflora HRMS replaces this fragmented chaos with one centralized command dashboard.
            </p>

            <p className="text-neutral-300 text-base leading-relaxed">
              By digitizing daily clock-ins via facial recognition, GPS mobile geofencing, and eSSL hardware, the system eliminates proxy attendance and calculates monthly salaries with zero human error. It pre-computes Bihar Professional Tax, Provident Fund (EPF), and Employee State Insurance (ESIC) deductions, generating instant compliance-ready bank transfer sheets and <strong className="text-white">WhatsApp salary slips</strong> — saving hundreds of administrative hours every year.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              {["Automated Lifecycle", "Zero Spreadsheet Errors", "Bihar Compliance Ready", "No Per-User Fee"].map((tag) => (
                <span key={tag} className="flex items-center gap-1.5 text-xs font-mono text-neutral-300 bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1.5">
                  <CheckCircle2 size={12} className="text-emerald-400" /> {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — FEATURES GRID (8 cards)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Modular Enterprise Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              8 Powerful Pillars of Webflora HRMS
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Deploy only the modules you need today — scale effortlessly as your Bihar operations grow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuresList.map((feat, idx) => {
              const IC = feat.icon;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className={`group relative p-6 rounded-2xl border ${feat.border} bg-gradient-to-br ${feat.color} hover:scale-[1.02] transition-all duration-300 cursor-default overflow-hidden`}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/[0.02] rounded-2xl" />

                  <div className="relative space-y-4">
                    <div className={`w-12 h-12 rounded-xl bg-black/40 border ${feat.border} flex items-center justify-center ${feat.accent} group-hover:scale-110 transition-transform duration-300`}>
                      <IC size={22} />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5">Module 0{idx + 1}</div>
                      <h3 className={`text-base font-bold text-white group-hover:${feat.accent} transition-colors mb-2`}>{feat.title}</h3>
                      <p className="text-xs text-neutral-400 font-light leading-relaxed">{feat.desc}</p>
                    </div>
                    <div className={`text-[10px] font-mono ${feat.accent} opacity-70 group-hover:opacity-100 transition-opacity`}>
                      Production Ready →
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — WHY BIHAR NEEDS HRMS
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Ground Reality &amp; ROI
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Why Businesses in Patna &amp; Bihar Need Dedicated HRMS
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Solving authentic operational challenges faced by Bihar organisations running multiple branches and mobile teams.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyBiharNeedsHrms.map((item, idx) => (
              <motion.div
                key={idx} variants={fadeUp}
                className="group relative p-7 rounded-2xl bg-[#0A0A0A] border border-white/[0.08] hover:border-[#FF3B00]/30 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 text-7xl font-black font-mono text-white/[0.025] leading-none select-none pointer-events-none pr-4 pt-2">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="relative space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#FF3B00]/10 border border-[#FF3B00]/20 flex items-center justify-center">
                      <Icon icon={item.icon} className="text-[#FF3B00] text-2xl" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black font-mono text-[#FF3B00]">{item.stat}</div>
                      <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">{item.statLabel}</div>
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-orange-300 transition-colors">{item.title}</h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Accent CTA card */}
            <motion.div variants={fadeUp}
              className="p-7 rounded-2xl bg-gradient-to-br from-[#FF3B00]/20 via-[#FF3B00]/10 to-transparent border border-[#FF3B00]/30 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-400">Local Advantage</div>
                <h3 className="text-xl font-bold text-white">Patna-Based Technical Support</h3>
                <p className="text-sm text-neutral-300 font-light leading-relaxed">
                  When you face an issue on salary day or hardware machines fail, our engineers visit your Patna office or assist over WhatsApp instantly — not a 48-hour email queue.
                </p>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-orange-300 transition-colors group">
                <span>Connect with Patna Engineering Team</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6 — INDUSTRY TABS
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Industry Specialisations
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Tailored HRMS for Every Industry
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Every sector in Bihar operates differently. We adapt shift rules, attendance methods, and statutory formulas to your industry.
            </p>
          </motion.div>

          {/* Tab pills (scrollable) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar max-w-5xl mx-auto">
            {industryTabs.map((tab, idx) => {
              const TI = tab.icon;
              const active = activeIndustryTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer min-h-[44px] ${
                    active
                      ? "bg-[#FF3B00] text-white shadow-lg shadow-[#FF3B00]/30 scale-[1.04]"
                      : "bg-white/[0.04] text-neutral-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.07]"
                  }`}
                >
                  <TI size={14} />
                  <span>{tab.title}</span>
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustryTab}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-8 max-w-5xl mx-auto p-8 sm:p-12 rounded-3xl bg-[#0A0A0A] border border-white/[0.08] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B00]/8 rounded-full blur-3xl pointer-events-none" />
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <div className="space-y-5">
                  <span className="text-[10px] font-mono text-[#FF3B00] uppercase font-bold tracking-widest">Industry Blueprint</span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">{industryTabs[activeIndustryTab].headline}</h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">{industryTabs[activeIndustryTab].description}</p>
                  <div className="flex items-center gap-4">
                    <Link href={industryTabs[activeIndustryTab].linkUrl} className="text-sm font-bold text-[#FF3B00] hover:underline flex items-center gap-1.5 group">
                      <span>{industryTabs[activeIndustryTab].linkText}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button onClick={scrollToLeadForm} className="px-5 py-2 bg-white/[0.07] hover:bg-white/[0.12] text-white rounded-full text-xs font-semibold transition-all cursor-pointer border border-white/10">
                      Get Quote
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {industryTabs[activeIndustryTab].features.map((f, fi) => (
                    <div key={fi} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-neutral-200">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 7 — COMPARISON TABLE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Strategic Investment
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Custom HRMS vs. Generic SaaS Subscriptions
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Compare long-term cost, IP ownership, and local adaptability before locking into monthly per-user traps.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="min-w-[700px] rounded-3xl border border-white/[0.08] overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]" style={{ background: "linear-gradient(90deg, rgba(255,59,0,0.08) 0%, rgba(255,255,255,0.02) 100%)" }}>
                    <th className="p-5 font-bold text-neutral-300 text-[11px] font-mono uppercase tracking-widest w-[30%]">Evaluation Factor</th>
                    <th className="p-5 font-bold text-[#FF3B00] text-[11px] font-mono uppercase tracking-widest w-[35%] border-x border-[#FF3B00]/20 bg-[#FF3B00]/[0.04]">
                      <span className="flex items-center gap-2"><CheckCircle2 size={14} /> Webflora Custom HRMS</span>
                    </th>
                    <th className="p-5 font-bold text-neutral-500 text-[11px] font-mono uppercase tracking-widest w-[35%]">Generic SaaS (Keka / Darwinbox)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {comparisonData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.015] transition-colors group">
                      <td className="p-5 font-semibold text-white text-sm">{row.feature}</td>
                      <td className="p-5 bg-[#FF3B00]/[0.025] border-x border-[#FF3B00]/[0.12] text-neutral-200">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span className="text-sm font-light">{row.webflora}</span>
                        </div>
                      </td>
                      <td className="p-5 text-neutral-500">
                        <div className="flex items-start gap-2.5">
                          <X size={15} className="text-rose-500 shrink-0 mt-0.5" />
                          <span className="text-sm font-light">{row.generic}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 8 — 5-STEP DELIVERY TIMELINE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Deployment Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              How We Deliver Your HRMS in 5 Structured Steps
            </h2>
            <p className="text-neutral-400 text-base font-light">
              From initial workforce policy audit to live biometric sync and ongoing AMC support.
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF3B00]/60 via-white/10 to-transparent hidden sm:block" />

            <div className="space-y-5">
              {deliverySteps.map((item, idx) => (
                <motion.div
                  key={idx} variants={fadeUp}
                  className={`relative flex flex-col sm:flex-row items-start gap-5 p-6 sm:p-8 rounded-2xl bg-gradient-to-r ${item.color} to-transparent border border-white/[0.07] hover:border-white/[0.14] transition-all duration-300 overflow-hidden`}
                >
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-black/60 border border-white/10 flex flex-col items-center justify-center shadow-lg">
                      <Icon icon={item.icon} className="text-[#FF3B00] text-2xl" />
                      <span className="text-[9px] font-mono text-neutral-500 mt-0.5">{item.step}</span>
                    </div>
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Step {item.step}</span>
                      <div className="h-px flex-1 bg-white/[0.05]" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 9 — CASE STUDIES
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Proven Client Results
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Real Impact for Bihar Organisations
            </h2>
            <p className="text-neutral-400 text-base font-light">
              How educational academies, manufacturers, and logistics enterprises resolved workforce bottlenecks.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hrmsCaseStudies.map((cs, idx) => (
              <motion.div
                key={cs.id} variants={fadeUp}
                className="group relative p-7 rounded-3xl bg-[#0A0A0A] border border-white/[0.08] hover:border-[#FF3B00]/35 transition-all duration-300 flex flex-col justify-between space-y-6 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF3B00]/[0.06] rounded-full blur-2xl pointer-events-none group-hover:opacity-100 opacity-0 transition-opacity duration-500" />

                <div className="space-y-4 relative">
                  <div>
                    <span className="text-[10px] font-mono text-[#FF3B00] uppercase font-bold tracking-widest">{cs.industry} · {cs.location}</span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-orange-200 transition-colors">{cs.clientName}</h3>
                    <div className="text-xs text-neutral-500 font-mono mt-0.5">{cs.staffCount}</div>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-white/[0.05] text-sm text-neutral-400 font-light">
                    <div><strong className="text-neutral-300 font-semibold text-xs uppercase tracking-wider">Challenge</strong><p className="mt-1">{cs.challenge}</p></div>
                    <div><strong className="text-neutral-300 font-semibold text-xs uppercase tracking-wider">Solution</strong><p className="mt-1">{cs.solution}</p></div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.05] text-center">
                    {cs.results.map((res, ri) => (
                      <div key={ri} className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                        <div className="text-sm font-black text-[#FF3B00] font-mono">{res.metric}</div>
                        <div className="text-[9px] text-neutral-500 font-mono leading-tight mt-0.5">{res.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href={cs.caseStudyUrl} className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-orange-400 transition-colors group/link">
                  <span>Read case study</span>
                  <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 10 — TESTIMONIALS CAROUSEL
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-14 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Client Voices
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Verified Reviews from Business Leaders in Bihar
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Real feedback from organisations that moved from spreadsheet chaos to automated HR systems.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}
            className="relative p-8 sm:p-12 rounded-3xl border border-white/[0.08] overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(255,59,0,0.08) 0%, rgba(10,10,10,1) 50%)" }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B00]/[0.07] rounded-full blur-3xl pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative space-y-6"
              >
                <div className="flex items-center gap-1.5">
                  {[...Array(hrmsTestimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-amber-400 fill-amber-400" />
                  ))}
                  <span className="ml-3 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Verified Google Review</span>
                </div>

                <blockquote className="text-lg sm:text-xl text-neutral-200 font-light italic leading-relaxed">
                  &ldquo;{hrmsTestimonials[activeTestimonial].feedback}&rdquo;
                </blockquote>

                <div className="flex items-center justify-between pt-5 border-t border-white/[0.07]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF3B00] to-orange-600 text-white flex items-center justify-center font-bold text-sm font-mono shadow-lg shadow-[#FF3B00]/20">
                      {hrmsTestimonials[activeTestimonial].avatar}
                    </div>
                    <div>
                      <div className="text-base font-bold text-white">{hrmsTestimonials[activeTestimonial].clientName}</div>
                      <div className="text-xs text-neutral-500 font-mono">{hrmsTestimonials[activeTestimonial].designation} · {hrmsTestimonials[activeTestimonial].company}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {hrmsTestimonials.map((_, di) => (
                      <button
                        key={di} onClick={() => setActiveTestimonial(di)}
                        aria-label={`Go to testimonial ${di + 1}`}
                        className={`rounded-full transition-all cursor-pointer ${activeTestimonial === di ? "w-7 h-2.5 bg-[#FF3B00]" : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 11 — PRICING
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Predictable Packages With Zero Per-User Trap
            </h2>
            <p className="text-neutral-400 text-base font-light">
              One-time deployment models tailored for your employee size. No monthly bills per employee — ever.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {hrmsPricingConfig.plans.map((plan, pi) => (
              <motion.div
                key={plan.id} variants={fadeUp}
                className={`relative p-8 rounded-3xl flex flex-col justify-between space-y-7 transition-all duration-300 overflow-hidden ${
                  plan.popular
                    ? "bg-gradient-to-b from-[#FF3B00]/15 via-[#0A0A0A] to-[#0A0A0A] border-2 border-[#FF3B00] shadow-[0_0_60px_rgba(255,59,0,0.25)] -translate-y-2"
                    : "bg-[#0A0A0A] border border-white/[0.08] hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF3B00] text-white text-[10px] font-bold uppercase tracking-widest px-5 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}
                <div className="space-y-5">
                  <div className="flex items-center justify-between pt-2">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${plan.popular ? "bg-[#FF3B00]/20 border-[#FF3B00]/40 text-orange-300" : "bg-white/[0.05] border-white/[0.1] text-neutral-400"}`}>
                      {plan.badge}
                    </span>
                    {plan.popular && <span className="text-[10px] font-mono text-orange-400 font-bold">★ Recommended</span>}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                    <p className="text-sm text-neutral-500 font-light mt-1.5 leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.07]">
                    <div className="text-3xl sm:text-4xl font-black text-white font-mono">{plan.startingPrice}</div>
                    <div className="text-xs text-neutral-500 font-mono mt-1">{plan.period}</div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-white/[0.05]">
                    {plan.features.map((f, fi) => (
                      <div key={fi} className="flex items-start gap-2.5 text-sm">
                        <Check size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-neutral-300 font-light">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={scrollToLeadForm}
                  className={`w-full py-4 rounded-full font-bold text-sm uppercase tracking-wider transition-all cursor-pointer min-h-[50px] ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#FF3B00] to-orange-500 hover:from-[#ff4e1a] hover:to-orange-400 text-white shadow-lg shadow-[#FF3B00]/30"
                      : "bg-white/[0.07] hover:bg-white/[0.14] text-white border border-white/10"
                  }`}
                >
                  {plan.ctaText}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* RELATED SOFTWARE SUITE & INTERNAL ECOSYSTEM LINKS                    */}
      {/* -------------------------------------------------------------------- */}
      <RelatedSoftwareSection currentSlug="/hrms-software-in-patna" />

      {/* ══════════════════════════════════════════════════════════
          SECTION 12 — FAQ ACCORDION
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-14 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Clarifications &amp; Details
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Everything you need to know about implementing Webflora HRMS in Patna and Bihar.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-3">
            {hrmsFaqData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? "border-[#FF3B00]/30 bg-gradient-to-r from-[#FF3B00]/[0.06] to-[#0A0A0A]" : "border-white/[0.08] bg-[#0A0A0A] hover:border-white/15"}`}>
                  <button
                    type="button" id={`faq-btn-${idx}`}
                    aria-expanded={isOpen} aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-1 focus:ring-[#FF3B00] cursor-pointer min-h-[60px]"
                  >
                    <span className={`text-sm sm:text-base font-semibold transition-colors ${isOpen ? "text-orange-300" : "text-white"}`}>
                      {idx + 1}. {faq.question}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${isOpen ? "bg-[#FF3B00] rotate-180" : "bg-white/[0.06]"}`}>
                      <ChevronDown size={16} className={isOpen ? "text-white" : "text-neutral-400"} />
                    </div>
                  </button>
                  <div
                    id={`faq-panel-${idx}`} role="region" aria-labelledby={`faq-btn-${idx}`}
                    className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <div className="px-6 pb-6 text-sm text-neutral-400 font-light leading-relaxed border-t border-white/[0.05] pt-4">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 13 — LEAD FORM CTA BAND
      ══════════════════════════════════════════════════════════ */}
      <section id="lead-form" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/[0.05] scroll-mt-24">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          <div className="relative p-[1.5px] rounded-[2rem] overflow-hidden" style={{ background: "linear-gradient(135deg, #FF3B00, rgba(255,255,255,0.15), #f97316)" }}>
            <div className="bg-[#070707] rounded-[1.9rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden space-y-10">
              {/* Background accents */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FF3B00]/12 blur-[120px] rounded-full pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/8 blur-[100px] rounded-full pointer-events-none" />

              {/* Header */}
              <div className="relative text-center space-y-4 max-w-2xl mx-auto">
                <span className="text-[11px] font-mono text-[#FF3B00] font-bold uppercase tracking-widest">Start Your HR Automation</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                  Book a Free HRMS Demo<br className="hidden sm:block" /> &amp; Get Custom Quote
                </h2>
                <p className="text-neutral-400 text-base font-light">
                  Fill in your company details. Our Patna engineering team will prepare a live demo environment matching your staff size and shift requirements within 2 hours.
                </p>
              </div>

              {/* Form */}
              <div className="relative max-w-2xl mx-auto">
                {formStatus === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="p-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={36} className="text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed font-light">
                      Thank you! Our Patna engineering team will call or WhatsApp you within 2 working hours with your tailored demo link and quote.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                      <a
                        href={`https://wa.me/918540814729?text=Hi%20Webflora,%20I%20just%20submitted%20the%20HRMS%20demo%20form%20for%20${encodeURIComponent(formData.name)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="w-full sm:w-auto px-7 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <Icon icon="logos:whatsapp-icon" width={16} />
                        <span>WhatsApp Immediately</span>
                      </a>
                      <button
                        onClick={() => { setFormStatus("idle"); setFormData({ name: "", phone: "", businessType: "Corporate Office / IT", employeeCount: "21 - 50 employees", message: "", website: "" }); }}
                        className="w-full sm:w-auto px-7 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-semibold transition-all cursor-pointer"
                      >
                        Submit Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                    {/* Honeypot */}
                    <input type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="hidden pointer-events-none opacity-0 absolute -left-[9999px]" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Your Name *</label>
                        <input type="text" required placeholder="e.g. Ramesh Chandra" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors placeholder:text-neutral-600 min-h-[50px]" />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Phone (10 Digits) *</label>
                        <input type="tel" required placeholder="9876543210" value={formData.phone} onChange={handlePhoneChange} className={`w-full bg-[#111]/80 border text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none transition-colors placeholder:text-neutral-600 min-h-[50px] ${phoneError ? "border-rose-500" : "border-white/10 focus:border-[#FF3B00]"}`} />
                        {phoneError && <p className="text-[11px] text-rose-400 font-mono mt-1">{phoneError}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Business Type *</label>
                        <select value={formData.businessType} onChange={(e) => setFormData({ ...formData, businessType: e.target.value })} className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors min-h-[50px]">
                          <option>Corporate Office / IT</option>
                          <option>School / Coaching Institute</option>
                          <option>Hospital / Clinic / Diagnostic</option>
                          <option>Factory / Manufacturing Unit</option>
                          <option>Retail / Supermarket / Store</option>
                          <option>Real Estate / Field Sales</option>
                          <option>Other Business</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Employee Count *</label>
                        <select value={formData.employeeCount} onChange={(e) => setFormData({ ...formData, employeeCount: e.target.value })} className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors min-h-[50px]">
                          <option>1 - 20 employees</option>
                          <option>21 - 50 employees</option>
                          <option>51 - 150 employees</option>
                          <option>151 - 500 employees</option>
                          <option>500+ employees</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Message / Special Requirement (Optional)</label>
                      <textarea rows={3} placeholder="Tell us about your existing biometric machines, shift rules, or payroll bottlenecks..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors placeholder:text-neutral-600" />
                    </div>

                    {formStatus === "error" && (
                      <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm rounded-xl flex items-center gap-2.5">
                        <AlertCircle size={16} className="shrink-0" />
                        <span>{formErrorMessage}</span>
                      </div>
                    )}

                    <button type="submit" disabled={formStatus === "submitting"} className="w-full py-4 bg-gradient-to-r from-[#FF3B00] to-orange-500 hover:from-[#ff4e1a] hover:to-orange-400 text-white rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_40px_rgba(255,59,0,0.4)] hover:shadow-[0_0_55px_rgba(255,59,0,0.5)] flex items-center justify-center gap-2.5 cursor-pointer min-h-[52px]">
                      {formStatus === "submitting" ? (
                        <><RefreshCw className="animate-spin" size={16} /><span>Transmitting...</span></>
                      ) : (
                        <><span>Submit Free Demo &amp; Quote Request</span><Send size={15} /></>
                      )}
                    </button>

                    <div className="text-center pt-1">
                      <span className="text-xs text-neutral-500">Prefer instant chat? </span>
                      <a href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20an%20HRMS%20demo" target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-400 hover:underline font-bold">
                        Chat on WhatsApp (+91 85408 14729) →
                      </a>
                    </div>
                  </form>
                )}
              </div>

              {/* Trust row */}
              <div className="relative flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-neutral-500 pt-6 border-t border-white/[0.07] max-w-lg mx-auto">
                {["Free Live Demo", "Zero Obligation Quote", "Patna On-Site Support"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-400" /> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 14 — STICKY MOBILE CTA BAR
      ══════════════════════════════════════════════════════════ */}
      <aside
        aria-label="Quick mobile actions"
        className="lg:hidden fixed bottom-0 left-0 w-full z-40 bg-[#070707]/95 backdrop-blur-xl border-t border-white/10 px-3 py-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
          <a href="tel:8540814729" aria-label="Call Webflora" className="flex-1 flex items-center justify-center gap-1.5 bg-white/[0.07] hover:bg-white/[0.12] active:scale-95 text-white rounded-full py-3 px-3 text-xs font-bold transition-all min-h-[46px] border border-white/10">
            <Phone size={14} className="text-orange-400" /><span>Call</span>
          </a>
          <a href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20an%20HRMS%20demo" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Webflora" className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 active:scale-95 text-emerald-300 rounded-full py-3 px-3 text-xs font-bold transition-all min-h-[46px]">
            <Icon icon="logos:whatsapp-icon" width={15} /><span>WhatsApp</span>
          </a>
          <button onClick={scrollToLeadForm} aria-label="Book Demo" className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#FF3B00] to-orange-500 hover:from-[#ff4e1a] active:scale-95 text-white rounded-full py-3 px-3 text-xs font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(255,59,0,0.4)] min-h-[46px] cursor-pointer">
            <Sparkles size={14} /><span>Book Demo</span>
          </button>
        </div>
      </aside>

    </main>
  );
}
