"use client";

import React, { useState, useEffect } from "react";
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
  Building2,
  ChevronDown,
  Check,
  Star,
  RefreshCw,
  Send,
  AlertCircle,
  FileText,
  Smartphone,
  Briefcase,
  Zap,
  Database,
  Lock,
  Calendar,
  Layers,
  Activity,
  GraduationCap,
  ShoppingBag,
  Home,
  MapPin,
  TrendingUp,
  X,
  Sparkles,
  BarChart3,
  Receipt,
  PhoneCall,
  UserCheck,
  Kanban,
  Target,
  Share2,
  Headphones,
  CheckSquare,
  Award,
} from "lucide-react";

import { crmPricingConfig } from "../../src/data/crm-pricing";
import { crmFaqData } from "../../src/data/crm-faq";
import ClientMarquee from "../Components/ClientMarquee";
import API_BASE_URL from "../config";
import RelatedSoftwareSection from "../Components/RelatedSoftwareSection";

/* ─────────────────────────────────────────────────────────────────
   PREMIUM CRM PIPELINE & WHATSAPP AUTOMATION MOCKUP (Hero Right Panel)
───────────────────────────────────────────────────────────────── */
const PIPELINE_COLUMNS = [
  {
    title: "New Leads",
    count: 24,
    badgeColor: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    leads: [
      { name: "Vikram M.", project: "3BHK · Bailey Rd", budget: "₹85L", time: "2m ago", source: "Facebook Ad", tag: "Hot Lead" },
      { name: "Pooja K.", project: "NEET Batch 2026", budget: "₹1.2L", time: "14m ago", source: "Website Form", tag: "Counseling" },
    ],
  },
  {
    title: "In Follow-Up",
    count: 14,
    badgeColor: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    leads: [
      { name: "Manoj A.", project: "Solar 10kW System", budget: "₹4.5L", time: "Today 11 AM", source: "Google Ads", tag: "Quote Sent" },
      { name: "Kavita S.", project: "Commercial Shop", budget: "₹62L", time: "Today 4 PM", source: "Walk-in", tag: "Site Visit" },
    ],
  },
  {
    title: "Won Deals",
    count: 18,
    badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    leads: [
      { name: "Sunil V.", project: "Danapur Plot", budget: "₹1.4Cr", time: "Closed", source: "Referral", tag: "Token Received" },
    ],
  },
];

const CrmPipelineMockup = () => {
  const [activeTab, setActiveTab] = useState("pipeline"); // 'pipeline' | 'whatsapp'
  const [activeLeadIdx, setActiveLeadIdx] = useState(0);
  const [activeMobileCol, setActiveMobileCol] = useState(0);

  const rotatingLeads = [
    { name: "Vikram Malhotra", phone: "+91 98721 XXXXX", project: "Bailey Rd 3BHK", budget: "₹85,00,000", rep: "Rajesh K.", status: "Site Visit Confirmed", chat: "Hi Vikram! Shared the floor plan, payment schedule & brochure on WhatsApp." },
    { name: "Pooja Keshri", phone: "+91 94310 XXXXX", project: "NEET Classroom Course", budget: "₹1,20,000", rep: "Neha S.", status: "Demo Class Today", chat: "Hello Pooja, your demo batch starts today at 4:00 PM at Boring Road." },
    { name: "Manoj Agrawal", phone: "+91 99342 XXXXX", project: "Commercial Solar System", budget: "₹4,50,000", rep: "Amit V.", status: "Quotation Sent", chat: "Mr. Agrawal, your subsidized 10kW quote with GST breakdown has been sent." },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLeadIdx((prev) => (prev + 1) % rotatingLeads.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [rotatingLeads.length]);

  return (
    <div className="relative w-full">
      {/* Radiant ambient glow */}
      <div className="absolute -top-12 -right-8 w-80 h-80 bg-[#FF3B00]/25 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Pill Badge 1 (Top Left) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="hidden sm:flex absolute -top-4 -left-3 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-emerald-500/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
      >
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-[10px] font-mono font-bold text-emerald-400">⚡ Auto Lead Assigned &lt; 30s</span>
      </motion.div>

      {/* Floating Pill Badge 2 (Bottom Right) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="hidden sm:flex absolute -bottom-4 -right-2 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-[#FF3B00]/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
      >
        <Icon icon="logos:whatsapp-icon" width={13} />
        <span className="text-[10px] font-mono font-bold text-orange-300">✓ WhatsApp Quotation Delivered</span>
      </motion.div>

      {/* Main Glassmorphic Dashboard Window */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#141414]/98 via-[#0C0C0C]/98 to-[#060606] border border-white/[0.12] p-4 sm:p-6 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl space-y-3.5 overflow-hidden">
        
        {/* Subtle top edge orange glow */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF3B00]/70 to-transparent" />

        {/* Dashboard Top Navigation Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-2 pl-1">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#FF3B00] to-orange-600 flex items-center justify-center text-white font-black text-[11px] shadow-sm shadow-[#FF3B00]/40">
                WF
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-tight">Webflora CRM</div>
                <div className="text-[9px] text-neutral-400 font-mono">Patna Regional Sales Hub</div>
              </div>
            </div>
          </div>

          {/* Desktop Tab Switcher */}
          <div className="hidden sm:flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white/[0.05] p-1 rounded-xl border border-white/10 text-[11px]">
              <button
                onClick={() => setActiveTab("pipeline")}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  activeTab === "pipeline"
                    ? "bg-[#FF3B00] text-white shadow-md shadow-[#FF3B00]/30"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Pipeline Kanban
              </button>
              <button
                onClick={() => setActiveTab("whatsapp")}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "whatsapp"
                    ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Icon icon="logos:whatsapp-icon" width={11} /> WhatsApp Bot
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Full-Width Segmented Tab Switcher */}
        <div className="grid grid-cols-2 gap-1.5 sm:hidden bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("pipeline")}
            className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "pipeline"
                ? "bg-[#FF3B00] text-white shadow-md shadow-[#FF3B00]/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <span>Pipeline Kanban</span>
          </button>
          <button
            onClick={() => setActiveTab("whatsapp")}
            className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "whatsapp"
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Icon icon="logos:whatsapp-icon" width={12} />
            <span>WhatsApp Bot</span>
          </button>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5 text-left">
          <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[9px] sm:text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Pipeline Value</div>
            <div className="text-sm sm:text-xl font-black text-white font-mono mt-0.5">₹2.84 Cr</div>
            <div className="text-[8px] sm:text-[9px] text-emerald-400 font-mono font-semibold">↑ +24% this month</div>
          </div>
          <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[9px] sm:text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Active Deals</div>
            <div className="text-sm sm:text-xl font-black text-orange-400 font-mono mt-0.5">148 Leads</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">5 Telecallers live</div>
          </div>
          <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[9px] sm:text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Conversion</div>
            <div className="text-sm sm:text-xl font-black text-emerald-400 font-mono mt-0.5">28.4%</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">Patna avg: 12%</div>
          </div>
        </div>

        {/* Dynamic Display Panel */}
        {activeTab === "pipeline" ? (
          <div className="space-y-3">
            {/* Desktop Visual 3-Column Kanban */}
            <div className="hidden sm:grid sm:grid-cols-3 gap-2">
              {PIPELINE_COLUMNS.map((col, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between pb-1 border-b border-white/5">
                    <span className="text-[10px] font-bold text-neutral-300 truncate">{col.title}</span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${col.badgeColor}`}>
                      {col.count}
                    </span>
                  </div>

                  {col.leads.map((lead, lIdx) => (
                    <div key={lIdx} className="p-2 rounded-lg bg-[#161616] border border-white/[0.07] space-y-1 hover:border-white/20 transition-colors">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-bold text-white truncate">{lead.name}</span>
                        <span className="text-[10px] font-black text-orange-400 font-mono shrink-0">{lead.budget}</span>
                      </div>
                      <div className="text-[9px] text-neutral-400 truncate">{lead.project}</div>
                      <div className="flex items-center justify-between pt-0.5 text-[8px] font-mono text-neutral-500">
                        <span className="text-neutral-400">{lead.source}</span>
                        <span className="text-orange-400/90">{lead.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Mobile Native Kanban Stage Switcher & Full-Width Lead Cards */}
            <div className="sm:hidden space-y-2">
              <div className="grid grid-cols-3 gap-1 bg-white/[0.03] p-1 rounded-xl border border-white/10 text-[11px]">
                {PIPELINE_COLUMNS.map((col, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveMobileCol(idx)}
                    className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      activeMobileCol === idx
                        ? "bg-white/15 text-white border border-white/20 shadow-sm"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    <span className="truncate">{col.title.split(" ")[0]}</span>
                    <span className={`text-[9px] font-mono font-bold px-1 rounded border ${col.badgeColor}`}>
                      {col.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Full-Width Lead Cards (No squishing, zero truncation) */}
              <div className="space-y-1.5">
                {PIPELINE_COLUMNS[activeMobileCol].leads.map((lead, lIdx) => (
                  <div key={lIdx} className="p-2.5 rounded-xl bg-[#161616] border border-white/[0.08] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{lead.name}</span>
                      <span className="text-xs font-black text-orange-400 font-mono">{lead.budget}</span>
                    </div>
                    <div className="text-[11px] text-neutral-300 font-light">{lead.project}</div>
                    <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] font-mono">
                      <span className="text-neutral-400">{lead.source}</span>
                      <span className="text-emerald-400 font-bold">{lead.tag}</span>
                      <span className="text-orange-400/90">{lead.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Incoming Lead Activity Bar */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLeadIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-r from-orange-500/10 via-white/[0.03] to-transparent border border-orange-500/25 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  <div className="text-left truncate max-w-[170px] sm:max-w-none">
                    <span className="font-bold text-white">{rotatingLeads[activeLeadIdx].name}</span>
                    <span className="text-neutral-400 font-mono text-[10px] sm:text-[11px]"> · {rotatingLeads[activeLeadIdx].project}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-orange-400 font-bold font-mono text-xs">{rotatingLeads[activeLeadIdx].budget}</span>
                  <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-neutral-300">
                    {rotatingLeads[activeLeadIdx].status}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* WhatsApp Automation Preview */
          <div className="p-3.5 rounded-xl bg-[#08150D] border border-emerald-500/25 space-y-3 text-left">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-500/20">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Icon icon="logos:whatsapp-icon" width={13} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">WhatsApp Cloud API Bot</div>
                  <div className="text-[9px] text-emerald-400/80 font-mono">Live CRM Lead Sync</div>
                </div>
              </div>
              <span className="text-[9px] font-mono text-emerald-300 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/20">
                ⚡ Instant Auto-Trigger
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/20 text-neutral-200 space-y-1.5">
                <div className="flex justify-between text-[10px] text-emerald-400 font-mono">
                  <span>To: {rotatingLeads[activeLeadIdx].name} ({rotatingLeads[activeLeadIdx].phone})</span>
                  <span>Sent 10:14 AM ✓✓</span>
                </div>
                <p className="text-[11px] font-light leading-relaxed">
                  {rotatingLeads[activeLeadIdx].chat}
                </p>
                <div className="pt-1 flex items-center gap-2 text-[10px] text-neutral-300 font-mono">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">📄 PDF Brochure &amp; Quote</span>
                  <span>(1.8 MB)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-emerald-400">
              <span>Next Follow-Up: Tomorrow 11:30 AM</span>
              <span className="text-neutral-400">Rep: {rotatingLeads[activeLeadIdx].rep}</span>
            </div>
          </div>
        )}

        {/* Quick Action Footer Strip */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-2 text-neutral-300">
            <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
            <span className="text-[11px] font-medium">Automatic lead allocation &amp; instant WhatsApp sync</span>
          </div>
          <span className="text-[10px] font-mono text-orange-400 font-bold shrink-0">1-Click Telecall</span>
        </div>

      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────────────────────────── */
export default function CrmSoftwarePatnaPage() {
  const [activeIndustryTab, setActiveIndustryTab] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Lead Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessType: "Real Estate & Housing",
    teamSize: "5 - 15 salespeople",
    message: "",
    website: "", // Honeypot field
  });
  const [phoneError, setPhoneError] = useState("");
  const [formStatus, setFormStatus] = useState("idle");
  const [formErrorMessage, setFormErrorMessage] = useState("");

  const validateIndianPhone = (phone) => /^[6-9]\d{9}$/.test(phone.replace(/\D/g, ""));

  const handlePhoneChange = (e) => {
    const val = e.target.value;
    setFormData({ ...formData, phone: val });
    if (val && !validateIndianPhone(val)) {
      setPhoneError("Please enter a valid 10-digit Indian phone number (starting with 6-9)");
    } else {
      setPhoneError("");
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check
    if (formData.website) {
      setFormStatus("success");
      return;
    }

    if (!validateIndianPhone(formData.phone)) {
      setPhoneError("Please enter a valid 10-digit Indian phone number.");
      return;
    }

    setFormStatus("submitting");
    setFormErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/api/public/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          service: "CRM Software in Patna",
          businessType: formData.businessType,
          teamSize: formData.teamSize,
          message: formData.message,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setFormStatus("success");
      } else {
        setFormStatus("error");
        setFormErrorMessage(
          data.message || "Failed to submit demo request. Please try WhatsApp directly."
        );
      }
    } catch {
      setFormStatus("error");
      setFormErrorMessage("Network error. Please call or WhatsApp us directly.");
    }
  };

  const scrollToLeadForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  /* ── 6 Signs Your Business Needs a CRM ── */
  const warningSigns = [
    { title: "Leads Lost from Missed Follow-Ups", desc: "Enquiries from Facebook, Justdial, and walk-ins get forgotten because sales reps lack automated reminders.", icon: AlertCircle },
    { title: "No Source ROI Visibility", desc: "You spend on Google ads, hoardings, and portals but cannot tell which specific channel generates paying customers.", icon: Target },
    { title: "Customer Numbers Locked in Personal Phones", desc: "Sales executives save contacts in personal diaries. When they quit, your customer relationships leave with them.", icon: Lock },
    { title: "No Pipeline Visibility for Management", desc: "Leadership cannot see how many deals are currently in negotiation, scheduled for site visits, or about to close.", icon: Kanban },
    { title: "Double-Calling and Embarrassing Overlaps", desc: "The same high-value prospect gets called by two different sales reps because contact history is fragmented.", icon: Users },
    { title: "Hours Wasted on Manual Excel Sheets", desc: "Compiling weekly telecalling and visit reports consumes half a day of executive time instead of closing sales.", icon: FileText },
  ];

  /* ── 11 Key Features ── */
  const crmFeatures = [
    { title: "Lead Capture from Every Source", desc: "Website forms, Facebook/Instagram lead ads, Google forms, Justdial/IndiaMART enquiries, and missed calls land in one centralized list.", icon: Share2, accent: "text-blue-400" },
    { title: "Automatic Lead Assignment", desc: "Route incoming leads instantly by city, product category, source, or fair round-robin distribution so no prospect waits for a callback.", icon: Users, accent: "text-emerald-400" },
    { title: "Visual Sales Pipeline", desc: "A customizable drag-and-drop Kanban board mapping your stages: New, Contacted, Site Visit / Demo, Negotiation, Won, or Lost.", icon: Kanban, accent: "text-orange-400" },
    { title: "Automated Follow-Up Reminders", desc: "Every deal gets a next-action date. Overdue calls and follow-ups are automatically flagged to both the rep and the branch manager.", icon: Clock, accent: "text-amber-400" },
    { title: "WhatsApp Integration", desc: "Send brochures, pricing quotations, and greeting messages directly from the CRM, keeping full conversation histories logged on the lead.", icon: MessageSquare, accent: "text-emerald-400" },
    { title: "Call Logging & Visit Notes", desc: "Record detailed call summaries, outcome tags (Interested, Busy, Call Back), and field visit notes so any colleague knows the full story.", icon: PhoneCall, accent: "text-purple-400" },
    { title: "Quotations & GST Invoicing", desc: "Generate professionally branded quotations with GST line items and send them to clients via PDF and WhatsApp in 1 click.", icon: Receipt, accent: "text-cyan-400" },
    { title: "Team Performance Dashboard", desc: "Track daily calls, site visits, demo conversions, and revenue by individual salesperson, branch location, or marketing channel.", icon: BarChart3, accent: "text-rose-400" },
    { title: "Mobile App for Field Teams", desc: "On-the-go mobile access empowering field sales reps across Bihar to update lead statuses, log geo-tagged visits, and set reminders.", icon: Smartphone, accent: "text-pink-400" },
    { title: "Role-Based Access Control", desc: "Granular permissions ensuring Admins, Branch Managers, and Telecallers access only their designated data with immutable activity logs.", icon: Shield, accent: "text-indigo-400" },
    { title: "Reports & Source-Wise ROI", desc: "Exportable conversion analytics showing lost-lead reasons, executive conversion rates, and exact advertising return on investment.", icon: TrendingUp, accent: "text-orange-400" },
  ];

  /* ── Industry Tabs ── */
  const industryTabs = [
    {
      title: "Real Estate",
      icon: Home,
      headline: "Real Estate Developers & Property Agencies in Patna",
      desc: "Track property inquiries, schedule site visits to Bailey Road or Bihta projects, manage flat/plot bookings, and automate staged payment milestone reminders.",
      bullets: ["Plot & flat inventory status sync", "Site visit driver & executive logs", "Payment milestone payment reminders", "WhatsApp brochure delivery in 1 click"],
      link: "/crm-software-in-patna",
    },
    {
      title: "Coaching & Schools",
      icon: GraduationCap,
      headline: "Coaching Institutes & Educational Academies in Bihar",
      desc: "Manage admission inquiries from Boring Road to Kankarbagh. Track counselling follow-ups, free demo class attendance, and automated admission fee reminders.",
      bullets: ["Counselor call logs & batch allotment", "Demo lecture attendance tracking", "Automated parent SMS & WhatsApp alerts", "Seamless sync with School ERP"],
      link: "/school-erp-software",
    },
    {
      title: "Hospitals & Clinics",
      icon: Activity,
      headline: "Healthcare Centers & Specialist OPD Clinics",
      desc: "Handle patient appointment enquiries, follow-up surgery schedules, visiting specialist consultation reminders, and diagnostic test recall follow-ups.",
      bullets: ["OPD appointment booking tracking", "Patient follow-up recall schedule", "Doctor duty roster coordination", "Integration with EHR software"],
      link: "/electronic-health-records-software",
    },
    {
      title: "Distributors & Traders",
      icon: ShoppingBag,
      headline: "Wholesalers, FMCG & Building Material Dealers",
      desc: "Empower field sales reps visiting retail outlets across Patna, Gaya, and Muzaffarpur to take dealer orders, log visits, and track outstanding balances.",
      bullets: ["Retailer visit geo-tagging", "Order collection & pending payment flags", "Dealer credit limit alerts", "Tally Prime ledger sync"],
      link: "/billing-software-in-patna",
    },
    {
      title: "Insurance & Finance",
      icon: Shield,
      headline: "Loan Consultants & Financial Advisors",
      desc: "Organize client KYC document stages, loan disbursement pipelines, life/health policy renewal reminders, and commission calculations.",
      bullets: ["Loan file stage tracking (Logged to Disbursed)", "Policy renewal automated alerts", "KYC document attachment vaults", "Agent payout & target tracking"],
      link: "/crm-software-in-patna",
    },
    {
      title: "Home & Solar Services",
      icon: Zap,
      headline: "Interior Designers & Solar Installation Companies",
      desc: "Manage site survey bookings across Patna, generate customized rooftop solar or interior quotations, and track project installation milestones.",
      bullets: ["Site survey photo & measurement logs", "Quotation revision histories", "Installation milestone checklists", "Warranty and AMC service reminders"],
      link: "/crm-software-in-patna",
    },
  ];

  /* ── Before vs After ── */
  const beforeAfterData = [
    { before: "Leads written in diaries, paper pads & personal WhatsApp chats", after: "Every lead organized in one centralized, searchable master database" },
    { before: "Follow-ups forgotten; warm prospects buy from competing firms", after: "Automated next-action reminders and overdue alerts for every salesperson" },
    { before: "Owner repeatedly asks 'how many leads today?' over phone calls", after: "Real-time management dashboard accessible anytime on phone or laptop" },
    { before: "When a salesperson quits, all customer relationships disappear with them", after: "100% of lead history, call recordings, and chat transcripts stay in the business" },
    { before: "No idea which Facebook ad or Justdial subscription generated revenue", after: "Source-wise conversion report showing exact return on advertising spend" },
  ];

  /* ── Custom vs SaaS Table ── */
  const comparisonData = [
    { feature: "Cost Structure", webflora: "Fixed project fee / Optional 100% source code ownership", saas: "Monthly fee per user — costs spiral as your sales team grows" },
    { feature: "Process Fit", webflora: "Customized around your exact sales stages and approval workflows", saas: "Rigid templates forcing your sales team to adapt to vendor software" },
    { feature: "Integrations", webflora: "Direct connectors for WhatsApp, Facebook ads, Tally Prime & any API", saas: "Limited to listed connectors; expensive premium add-on fees" },
    { feature: "Data Ownership", webflora: "Stored on your own dedicated server with 100% data sovereignty", saas: "Locked inside vendor proprietary servers with monthly subscription dependencies" },
    { feature: "Technical Support", webflora: "Local Patna engineering team with WhatsApp & on-premise office visits", saas: "Anonymous email ticket queues with 48–72 hour typical response lag" },
  ];

  /* ── 5-Step Delivery ── */
  const deliverySteps = [
    { step: "01", title: "Discovery & Process Mapping", desc: "We analyze your inbound lead sources (Facebook, website, walk-ins, phone), sales stages, approval steps, and user roles." },
    { step: "02", title: "Design & Working Prototype", desc: "You review and test an interactive working prototype of your custom pipeline before full system deployment." },
    { step: "03", title: "Build & Multi-Source Integration", desc: "We configure your CRM instance, import existing leads from Excel, and connect Facebook ads, website forms, and WhatsApp." },
    { step: "04", title: "Staff Training & Pilot Run", desc: "Your telecallers and sales team test the live system for 1 to 2 weeks with direct technical handholding." },
    { step: "05", title: "Go-Live & Dedicated Local Support", desc: "Switch to 100% automated lead tracking with local Patna on-premise support visits and direct WhatsApp engineer assistance." },
  ];

  /* ── Animations ── */
  const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };
  const stagger = { show: { transition: { staggerChildren: 0.08 } } };

  return (
    <main className="min-h-screen bg-[#050505] text-neutral-200 selection:bg-[#FF3B00] selection:text-white relative overflow-x-hidden font-sans">

      {/* ── Ambient Background Glows ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-[12%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full opacity-[0.14] blur-[150px]" style={{ background: "radial-gradient(circle, #FF3B00 0%, #ff6b3d 40%, transparent 70%)" }} />
        <div className="absolute top-[38%] -left-[15%] w-[650px] h-[650px] rounded-full opacity-[0.07] blur-[170px]" style={{ background: "radial-gradient(circle, #FF3B00 0%, transparent 70%)" }} />
        <div className="absolute top-[72%] -right-[15%] w-[650px] h-[650px] rounded-full opacity-[0.08] blur-[170px]" style={{ background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)" }} />
      </div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1 — HERO SECTION
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column */}
          <motion.div className="lg:col-span-7 space-y-6 text-left" initial="hidden" animate="show" variants={stagger}>
            
            {/* Pill & Verified Score Badge */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF3B00]/15 via-orange-500/10 to-transparent border border-[#FF3B00]/30 rounded-full px-4 py-1.5 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-[#FF3B00] animate-pulse" />
                <span className="text-[11px] sm:text-xs font-bold tracking-widest text-orange-200 uppercase font-mono">
                  CUSTOM CRM &amp; SALES ENGINE • PATNA, BIHAR
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/25 rounded-full px-3 py-1">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span className="text-[11px] font-semibold text-amber-300">4.9 Google Score (52+ Reviews)</span>
              </div>
            </motion.div>

            {/* Premium Symmetric H1 Heading */}
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black tracking-tight leading-[1.14] text-white">
              CRM Software in Patna, Bihar
              <span className="block mt-2 sm:mt-2.5 text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF3B00] via-orange-400 to-amber-300">
                Capture Leads. Automate WhatsApp. Close Deals Faster.
              </span>
            </motion.h1>

            {/* Punchy, Readable Intro */}
            <motion.p variants={fadeUp} className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed max-w-xl">
              Stop losing valuable leads in notebooks, spreadsheets, and personal chats. Webflora Technologies builds high-conversion custom CRM systems in Patna that capture every lead automatically, trigger instant WhatsApp follow-ups, and give you live deal tracking—with <strong className="text-white font-medium">zero per-user monthly fees</strong>.
            </motion.p>

            {/* High-Impact Benefit Tags */}
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {[
                { title: "Multi-Source Capture", desc: "Facebook, Google, Justdial & Walk-ins", icon: Share2, color: "text-blue-400" },
                { title: "WhatsApp Cloud API", desc: "Auto quotes, brochures & alerts", icon: MessageSquare, color: "text-emerald-400" },
                { title: "100% Code Ownership", desc: "Fixed cost, zero monthly user tax", icon: Lock, color: "text-orange-400" },
              ].map((b, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start gap-2.5 hover:border-white/20 transition-colors">
                  <div className="w-7 h-7 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <b.icon size={13} className={b.color} />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-white leading-tight">{b.title}</div>
                    <div className="text-[10px] text-neutral-400 mt-0.5 font-light leading-tight">{b.desc}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* High-Converting CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={scrollToLeadForm}
                className="group flex items-center justify-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#FF3B00] via-orange-500 to-amber-500 hover:from-[#ff4e1a] hover:to-orange-400 text-white rounded-full font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_40px_rgba(255,59,0,0.45)] hover:scale-[1.03] cursor-pointer min-h-[50px]"
              >
                <Sparkles size={16} />
                <span>Book Free Live Demo</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20a%20CRM%20demo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-8 py-3.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-500/50 text-emerald-300 rounded-full font-bold text-sm tracking-wide transition-all backdrop-blur-md hover:scale-[1.02] min-h-[50px]"
              >
                <Icon icon="logos:whatsapp-icon" width={18} />
                <span>WhatsApp Us</span>
              </a>
            </motion.div>

            {/* Micro Trust Strip */}
            <motion.div variants={fadeUp} className="pt-3 border-t border-white/[0.07] flex flex-wrap gap-5 text-xs text-neutral-400 font-mono">
              <span className="flex items-center gap-1.5"><Shield size={13} className="text-emerald-400" /> 100% Inbound Lead Sync</span>
              <span className="flex items-center gap-1.5"><Zap size={13} className="text-orange-400" /> WhatsApp Follow-Up Engine</span>
              <span className="flex items-center gap-1.5"><MapPin size={13} className="text-purple-400" /> Patna On-Site Support</span>
            </motion.div>

          </motion.div>

          {/* Right Column: Animated Interactive CRM Pipeline */}
          <motion.div
            className="lg:col-span-5 relative w-full"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <CrmPipelineMockup />
          </motion.div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — TRUST STRIP & CLIENT MARQUEE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-12 border-y border-white/[0.06] bg-[#030303]/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center pb-10 border-b border-white/[0.06]">
            {[
              { val: "200+", label: "Projects Delivered", color: "text-white" },
              { val: "150+", label: "Clients Served", color: "text-white" },
              { val: "MSME", label: "Govt. Registered (UDYAM-BR)", color: "text-[#FF3B00]" },
              { val: "Patna", label: "Dedicated Local Team", color: "text-white" },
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
          SECTION 3 — WHAT IS CRM SOFTWARE?
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="relative p-8 sm:p-12 rounded-[2rem] overflow-hidden border border-white/[0.08]"
          style={{ background: "linear-gradient(135deg, rgba(255,59,0,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(59,130,246,0.05) 100%)" }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B00]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-5 relative max-w-3xl">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Core Understanding
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              What is CRM Software?
            </h2>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-light">
              CRM (Customer Relationship Management) software stores every lead and customer, records each call, message and visit, and tells your team who to contact next. Instead of depending on one salesperson&apos;s memory or phone, the whole history stays in the business. If a salesperson leaves, the leads stay.
            </p>

            <p className="text-neutral-300 text-base leading-relaxed font-light">
              For businesses in Patna, Gaya, Muzaffarpur, and across Bihar, where deals close through timely follow-up calls, field visits, and WhatsApp interactions, our CRM ensures zero lead leakage, total pipeline clarity, and higher conversion rates.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {["Lead Centralization", "Conversation History Retention", "Overdue Action Alerts", "WhatsApp Quotations"].map((tag) => (
                <span key={tag} className="flex items-center gap-1.5 text-xs font-mono text-neutral-300 bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1.5">
                  <CheckCircle2 size={12} className="text-emerald-400" /> {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — SIGNS YOUR BUSINESS NEEDS A CRM (6 CARDS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Sales Bottlenecks
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Signs Your Business Needs a CRM
            </h2>
            <p className="text-neutral-400 text-base font-light">
              If your team experiences any of these friction points, deals and revenue are slipping through the cracks.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {warningSigns.map((sign, idx) => {
              const SignIcon = sign.icon;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className="p-7 rounded-2xl bg-[#0A0A0A] border border-white/[0.08] hover:border-rose-500/30 transition-all duration-300 space-y-4 relative overflow-hidden group"
                >
                  <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-105 transition-transform">
                    <SignIcon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-rose-300 transition-colors">
                    {sign.title}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">
                    {sign.desc}
                  </p>
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">
                    Risk Factor #{idx + 1}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — 11 KEY FEATURES GRID
      ══════════════════════════════════════════════════════════ */}
      <section id="features" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Engineered For Conversions
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Key Features of Our CRM Software
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Built specifically around the way Indian and Bihar businesses sell, negotiate, and close deals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {crmFeatures.map((feat, idx) => {
              const FeatIcon = feat.icon;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className="p-7 rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.08] hover:border-[#FF3B00]/40 transition-all duration-300 space-y-4 relative group"
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center ${feat.accent} group-hover:scale-110 transition-transform`}>
                      <FeatIcon size={22} />
                    </div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                      Feature {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6 — CRM FOR DIFFERENT BUSINESSES IN PATNA (TABS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Sector Specializations
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              CRM for Different Businesses in Patna
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Sales cycles differ by industry. We tailor fields, deal stages, and automated reminders to your domain.
            </p>
          </motion.div>

          {/* Industry Tab Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar max-w-5xl mx-auto">
            {industryTabs.map((tab, idx) => {
              const TabIcon = tab.icon;
              const active = activeIndustryTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer min-h-[44px] ${
                    active
                      ? "bg-[#FF3B00] text-white shadow-lg shadow-[#FF3B00]/30 scale-[1.03]"
                      : "bg-white/[0.04] text-neutral-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.07]"
                  }`}
                >
                  <TabIcon size={14} />
                  <span>{tab.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Industry Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustryTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="mt-8 max-w-5xl mx-auto p-8 sm:p-12 rounded-3xl bg-[#0A0A0A] border border-white/[0.08] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B00]/8 rounded-full blur-3xl pointer-events-none" />

              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <div className="space-y-5">
                  <span className="text-[10px] font-mono text-[#FF3B00] uppercase font-bold tracking-widest">
                    Industry Blueprint
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {industryTabs[activeIndustryTab].headline}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">
                    {industryTabs[activeIndustryTab].desc}
                  </p>
                  <div className="flex items-center gap-4 pt-2">
                    <Link
                      href={industryTabs[activeIndustryTab].link}
                      className="text-sm font-bold text-[#FF3B00] hover:underline flex items-center gap-1.5 group"
                    >
                      <span>Explore Specialized Solution</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button
                      onClick={scrollToLeadForm}
                      className="px-5 py-2 bg-white/[0.07] hover:bg-white/[0.12] text-white rounded-full text-xs font-semibold transition-all cursor-pointer border border-white/10"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {industryTabs[activeIndustryTab].bullets.map((b, bi) => (
                    <div key={bi} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-neutral-200">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 7 — BEFORE AND AFTER A CRM (TABLE/CARDS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              The Transformation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Before and After a CRM
            </h2>
            <p className="text-neutral-400 text-base font-light">
              See the measurable operational shift when your sales team moves from notebook chaos to a structured digital pipeline.
            </p>
          </motion.div>

          <div className="space-y-4">
            {beforeAfterData.map((row, idx) => (
              <motion.div
                key={idx} variants={fadeUp}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 sm:p-6 rounded-2xl bg-[#090909] border border-white/[0.08]"
              >
                <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/[0.05] border border-rose-500/20">
                  <X size={18} className="text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-mono text-rose-400 uppercase font-bold tracking-wider mb-1">Before CRM</div>
                    <p className="text-sm text-neutral-300 font-light">{row.before}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/[0.05] border border-emerald-500/20">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider mb-1">With Webflora CRM</div>
                    <p className="text-sm text-neutral-200 font-medium">{row.after}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 8 — CUSTOM CRM DEVELOPMENT COMPANY IN PATNA
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/[0.05]">
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white/[0.04] to-transparent border border-white/[0.09] space-y-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF3B00]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4 max-w-3xl relative">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Local Engineering Strength
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              CRM Software Development Company in Patna
            </h2>

            <p className="text-neutral-300 text-base leading-relaxed font-light">
              Need a CRM built around your own sales process? <strong className="text-white font-medium">Webflora Technologies</strong> is a Patna-based <Link href="/it-company-in-patna/software-development-company-in-patna" className="text-[#FF3B00] hover:underline font-medium">software development company</Link> that designs, builds and supports custom CRM systems for Bihar businesses. Our team handles requirement analysis, UI design, web and mobile development, WhatsApp and call integration, reporting, testing, deployment and long-term support, all from our Patna office.
            </p>

            <p className="text-neutral-300 text-base leading-relaxed font-light">
              If your sales stages, approval steps or reports differ from a standard tool, a custom CRM fits your business instead of forcing you to change. Built with <strong className="text-white font-mono">Next.js, Node.js, and PostgreSQL/MongoDB</strong> for lightning performance and absolute data security.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> Next.js &amp; Node.js Architecture</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> WhatsApp Cloud API Ready</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> On-Premise / Cloud Hosting Freedom</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 9 — CUSTOM CRM VS READY-MADE SAAS TABLE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Investment Comparison
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Webflora Custom CRM vs. Ready-Made SaaS
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Compare long-term costs, data sovereignty, and customization before locking into monthly per-user subscriptions.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="min-w-[700px] rounded-3xl border border-white/[0.08] overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]" style={{ background: "linear-gradient(90deg, rgba(255,59,0,0.08) 0%, rgba(255,255,255,0.02) 100%)" }}>
                    <th className="p-5 font-bold text-neutral-300 text-[11px] font-mono uppercase tracking-widest w-[25%]">Factor</th>
                    <th className="p-5 font-bold text-[#FF3B00] text-[11px] font-mono uppercase tracking-widest w-[40%] border-x border-[#FF3B00]/20 bg-[#FF3B00]/[0.04]">
                      <span className="flex items-center gap-2"><CheckCircle2 size={14} /> Webflora Custom CRM</span>
                    </th>
                    <th className="p-5 font-bold text-neutral-500 text-[11px] font-mono uppercase tracking-widest w-[35%]">Ready-Made SaaS CRM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {comparisonData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.015] transition-colors">
                      <td className="p-5 font-semibold text-white">{row.feature}</td>
                      <td className="p-5 bg-[#FF3B00]/[0.025] border-x border-[#FF3B00]/[0.12] text-neutral-200">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span className="text-sm font-light">{row.webflora}</span>
                        </div>
                      </td>
                      <td className="p-5 text-neutral-400">
                        <div className="flex items-start gap-2.5">
                          <X size={15} className="text-rose-500 shrink-0 mt-0.5" />
                          <span className="text-sm font-light">{row.saas}</span>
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
          SECTION 10 — AREAS WE SERVE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Local Ground Presence
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Areas We Serve in Patna &amp; Across Bihar
            </h2>
            <p className="text-neutral-400 text-base font-light">
              We deploy and support custom CRM systems for real estate developers, coaching hubs, and commercial dealers throughout Bihar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="p-7 rounded-2xl bg-[#090909] border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2.5 text-orange-400 font-mono text-xs uppercase font-bold">
                <MapPin size={16} /> Key Patna Hubs
              </div>
              <h3 className="text-xl font-bold text-white">Patna Locality Coverage</h3>
              <p className="text-sm text-neutral-300 font-light leading-relaxed">
                We work closely with coaching centers along <strong className="text-white">Boring Road</strong> and <strong className="text-white">Kankarbagh</strong>, real estate corporate offices on <strong className="text-white">Bailey Road</strong> and <strong className="text-white">Danapur</strong>, industrial distributors in <strong className="text-white">Patliputra</strong>, and healthcare clinics across <strong className="text-white">Rajendra Nagar</strong> and <strong className="text-white">Saketpuri</strong>.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#090909] border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2.5 text-blue-400 font-mono text-xs uppercase font-bold">
                <Building2 size={16} /> Regional Bihar Expansion
              </div>
              <h3 className="text-xl font-bold text-white">Major Bihar Cities</h3>
              <p className="text-sm text-neutral-300 font-light leading-relaxed">
                Beyond Patna, our CRM systems empower businesses operating multi-city sales networks across <strong className="text-white">Gaya, Muzaffarpur, Bhagalpur, Darbhanga, Arrah, and Purnia</strong> with centralized management and mobile field app tracking.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 11 — HOW WE DELIVER YOUR CRM (5 STEPS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Structured Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              How We Deliver Your CRM in 5 Steps
            </h2>
            <p className="text-neutral-400 text-base font-light">
              From mapping your lead sources to live WhatsApp integration and full telecaller training.
            </p>
          </motion.div>

          <div className="space-y-5">
            {deliverySteps.map((step, idx) => (
              <motion.div
                key={idx} variants={fadeUp}
                className="flex flex-col sm:flex-row items-start gap-5 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.15] transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#FF3B00]/10 border border-[#FF3B00]/25 flex items-center justify-center text-[#FF3B00] font-mono font-bold text-lg shrink-0">
                  {step.step}
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Phase {step.step}</span>
                    <div className="h-px flex-1 bg-white/[0.05]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 12 — PRICING SECTION
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              CRM Software Pricing in Patna
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Predictable packages tailored for your team size. Zero monthly recurring per-user licenses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {crmPricingConfig.plans.map((plan) => (
              <motion.div
                key={plan.id} variants={fadeUp}
                className={`relative p-8 rounded-3xl flex flex-col justify-between space-y-7 transition-all duration-300 ${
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
                      ? "bg-gradient-to-r from-[#FF3B00] to-orange-500 hover:from-[#ff4e1a] text-white shadow-lg shadow-[#FF3B00]/30"
                      : "bg-white/[0.07] hover:bg-white/[0.14] text-white border border-white/10"
                  }`}
                >
                  {plan.ctaText}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Worked Example Callout */}
          <motion.div variants={fadeUp} className="mt-12 p-6 rounded-2xl bg-white/[0.025] border border-white/[0.07] max-w-4xl mx-auto flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">{crmPricingConfig.workedExample.headline}</h4>
              <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1 leading-relaxed">
                {crmPricingConfig.workedExample.text}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 13 — WHY CHOOSE WEBFLORA FOR CRM IN PATNA
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              The Webflora Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Why Choose Webflora for CRM in Patna?
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Built on ground realities of Bihar sales teams, not generic Silicon Valley templates.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Local Team in Patna", desc: "Meet us at our office, discuss your pipeline in person, and get on-site training whenever needed.", icon: MapPin },
              { title: "Built for Indian Sales", desc: "WhatsApp, calls and field visits are central to our architecture, not bolted-on afterthoughts.", icon: MessageSquare },
              { title: "No Per-User License Trap", desc: "Scale from 5 to 50 salespeople without paying ballooning monthly software taxes.", icon: Users },
              { title: "Source Code Ownership Option", desc: "Complete intellectual property handover on enterprise projects with total data sovereignty.", icon: Lock },
              { title: "200+ Projects Delivered", desc: "Proven track record delivering reliable business software across real estate, education, and retail.", icon: Award },
            ].map((p, idx) => {
              const PIcon = p.icon;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className="p-7 rounded-2xl bg-[#090909] border border-white/[0.08] space-y-4 group hover:border-[#FF3B00]/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FF3B00]/10 border border-[#FF3B00]/20 flex items-center justify-center text-[#FF3B00] group-hover:scale-105 transition-transform">
                    <PIcon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors">{p.title}</h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* RELATED SOFTWARE SUITE & INTERNAL ECOSYSTEM LINKS                    */}
      {/* -------------------------------------------------------------------- */}
      <RelatedSoftwareSection currentSlug="/crm-software-in-patna" />

      {/* ══════════════════════════════════════════════════════════
          SECTION 14 — FREQUENTLY ASKED QUESTIONS (11 ACCORDIONS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-14 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Everything you need to know about implementing Webflora CRM in Patna and Bihar.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-3">
            {crmFaqData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-[#FF3B00]/30 bg-gradient-to-r from-[#FF3B00]/[0.06] to-[#0A0A0A]"
                      : "border-white/[0.08] bg-[#0A0A0A] hover:border-white/15"
                  }`}
                >
                  <button
                    type="button"
                    id={`faq-crm-${idx}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-crm-${idx}`}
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
                    id={`faq-panel-crm-${idx}`}
                    role="region"
                    aria-labelledby={`faq-crm-${idx}`}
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
          SECTION 15 — FINAL CTA BAND WITH COMPLETE LEAD FORM
      ══════════════════════════════════════════════════════════ */}
      <section id="lead-form" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/[0.05] scroll-mt-24">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          <div className="relative p-[1.5px] rounded-[2rem] overflow-hidden" style={{ background: "linear-gradient(135deg, #FF3B00, rgba(255,255,255,0.15), #f97316)" }}>
            <div className="bg-[#070707] rounded-[1.9rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden space-y-10">

              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FF3B00]/12 blur-[120px] rounded-full pointer-events-none" />

              <div className="relative text-center space-y-4 max-w-2xl mx-auto">
                <span className="text-[11px] font-mono text-[#FF3B00] font-bold uppercase tracking-widest">
                  STOP LOSING LEADS
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                  See Your Entire Sales Pipeline<br className="hidden sm:block" /> in One Central Dashboard
                </h2>
                <p className="text-neutral-400 text-base font-light">
                  Fill in your details below. Our Patna engineering team will prepare a custom CRM demo environment configured with your sales stages.
                </p>
              </div>

              <div className="relative max-w-2xl mx-auto">
                {formStatus === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={36} className="text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Inquiry Received Successfully!</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed font-light">
                      Thank you! Our technical sales engineers in Patna will call or WhatsApp you within 2 working hours with your custom demo.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                      <a
                        href={`https://wa.me/918540814729?text=Hi%20Webflora,%20I%20just%20submitted%20the%20CRM%20demo%20form%20for%20${encodeURIComponent(formData.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-7 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <Icon icon="logos:whatsapp-icon" width={16} />
                        <span>WhatsApp Immediately</span>
                      </a>
                      <button
                        onClick={() => {
                          setFormStatus("idle");
                          setFormData({ name: "", phone: "", businessType: "Real Estate & Housing", teamSize: "5 - 15 salespeople", message: "", website: "" });
                        }}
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
                        <input
                          type="text" required placeholder="e.g. Ramesh Verma"
                          value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors placeholder:text-neutral-600 min-h-[50px]"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Phone (10 Digits) *</label>
                        <input
                          type="tel" required placeholder="9876543210"
                          value={formData.phone} onChange={handlePhoneChange}
                          className={`w-full bg-[#111]/80 border text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none transition-colors placeholder:text-neutral-600 min-h-[50px] ${phoneError ? "border-rose-500" : "border-white/10 focus:border-[#FF3B00]"}`}
                        />
                        {phoneError && <p className="text-[11px] text-rose-400 font-mono mt-1">{phoneError}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Business Type *</label>
                        <select
                          value={formData.businessType}
                          onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                          className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors min-h-[50px]"
                        >
                          <option>Real Estate &amp; Housing</option>
                          <option>Coaching Institute / School</option>
                          <option>Hospital / Clinic / Diagnostic</option>
                          <option>Distributor / Wholesale Trader</option>
                          <option>Insurance / Loan Consultancy</option>
                          <option>Home Services / Solar / Interior</option>
                          <option>Education / Travel Consultancy</option>
                          <option>Other Sales Business</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Sales Team Size *</label>
                        <select
                          value={formData.teamSize}
                          onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                          className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors min-h-[50px]"
                        >
                          <option>1 - 4 telecallers / sales reps</option>
                          <option>5 - 15 salespeople</option>
                          <option>16 - 35 salespeople</option>
                          <option>35+ enterprise sales team</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-neutral-300 text-xs font-bold uppercase tracking-wider">Special Requirement (Optional)</label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your main lead sources (Facebook ads, Justdial, walk-ins) or specific WhatsApp follow-up needs..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#111]/80 border border-white/10 text-white rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-[#FF3B00] transition-colors placeholder:text-neutral-600"
                      />
                    </div>

                    {formStatus === "error" && (
                      <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm rounded-xl flex items-center gap-2.5">
                        <AlertCircle size={16} className="shrink-0" />
                        <span>{formErrorMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full py-4 bg-gradient-to-r from-[#FF3B00] to-orange-500 hover:from-[#ff4e1a] hover:to-orange-400 text-white rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_40px_rgba(255,59,0,0.4)] hover:shadow-[0_0_55px_rgba(255,59,0,0.5)] flex items-center justify-center gap-2.5 cursor-pointer min-h-[52px]"
                    >
                      {formStatus === "submitting" ? (
                        <><RefreshCw className="animate-spin" size={16} /><span>Transmitting Details...</span></>
                      ) : (
                        <><span>Book Free Demo &amp; Get Custom Quote</span><Send size={15} /></>
                      )}
                    </button>

                    <div className="text-center pt-1">
                      <span className="text-xs text-neutral-500">Prefer instant WhatsApp chat? </span>
                      <a
                        href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20a%20CRM%20demo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-emerald-400 hover:underline font-bold"
                      >
                        Chat with our Patna engineers (+91 85408 14729) →
                      </a>
                    </div>
                  </form>
                )}
              </div>

              {/* Bottom Trust Indicators */}
              <div className="relative flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-neutral-500 pt-6 border-t border-white/[0.07] max-w-lg mx-auto">
                {["Free Working Demo", "Zero Per-User Tax", "Patna On-Site Support"].map((t) => (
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
          SECTION 16 — STICKY MOBILE CTA BAR
      ══════════════════════════════════════════════════════════ */}
      <aside
        aria-label="Quick mobile actions"
        className="lg:hidden fixed bottom-0 left-0 w-full z-40 bg-[#070707]/95 backdrop-blur-xl border-t border-white/10 px-3 py-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
          <a
            href="tel:8540814729"
            aria-label="Call Webflora"
            className="flex-1 flex items-center justify-center gap-1.5 bg-white/[0.07] hover:bg-white/[0.12] active:scale-95 text-white rounded-full py-3 px-3 text-xs font-bold transition-all min-h-[46px] border border-white/10"
          >
            <Phone size={14} className="text-orange-400" />
            <span>Call</span>
          </a>
          <a
            href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20a%20CRM%20demo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Webflora"
            className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 active:scale-95 text-emerald-300 rounded-full py-3 px-3 text-xs font-bold transition-all min-h-[46px]"
          >
            <Icon icon="logos:whatsapp-icon" width={15} />
            <span>WhatsApp</span>
          </a>
          <button
            onClick={scrollToLeadForm}
            aria-label="Book Demo"
            className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#FF3B00] to-orange-500 hover:from-[#ff4e1a] active:scale-95 text-white rounded-full py-3 px-3 text-xs font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(255,59,0,0.4)] min-h-[46px] cursor-pointer"
          >
            <Sparkles size={14} />
            <span>Book Demo</span>
          </button>
        </div>
      </aside>

    </main>
  );
}
