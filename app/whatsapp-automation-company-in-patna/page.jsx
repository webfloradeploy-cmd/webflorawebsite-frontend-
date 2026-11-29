"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Bot,
  Zap,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Smartphone,
  PhoneCall,
  ChevronDown,
  AlertTriangle,
  FileText,
  DollarSign,
  Send,
  Clock,
  Layers,
  Database,
  Search,
  Check,
  X,
  Lock,
  MapPin,
  Building2,
  GraduationCap,
  Store,
  Heart,
  Briefcase,
  HelpCircle,
  QrCode,
  Share2,
} from "lucide-react";

import { whatsappPricingConfig } from "../../src/data/whatsapp-pricing";
import { whatsappFaqData } from "../../src/data/whatsapp-faq";
import API_BASE_URL from "../config";
import RelatedSoftwareSection from "../Components/RelatedSoftwareSection";

/* -------------------------------------------------------------------------- */
/* Interactive Simulator: Official WhatsApp Business API & Bot Console        */
/* Fixed height container (h-[270px]) prevents layout shift on tab changes     */
/* -------------------------------------------------------------------------- */
const sampleConversations = [
  { id: "C1", user: "Vikram Malhotra", source: "Facebook Ad (Real Estate)", time: "Just now", status: "Bot Responded", msg: "Hi, I want details on 3BHK flats on Bailey Road", tag: "Hot Lead" },
  { id: "C2", user: "Dr. Ananya Roy", source: "Website Button (Clinic)", time: "2m ago", status: "Slot Booked", msg: "Need appointment for dental checkup tomorrow 4 PM", tag: "Patient" },
  { id: "C3", user: "Sunil Verma (Parent)", source: "School ERP Alert", time: "5m ago", status: "Fee Paid", msg: "Paid Class 9 Term-2 fees via UPI link", tag: "School ERP" },
];

function WhatsAppOperationsMockup() {
  const [activeTab, setActiveTab] = useState("bot"); // bot, inbox, broadcast, crm
  const [messages, setMessages] = useState([
    { sender: "customer", text: "Namaste! Mujhe Patna mein admission fees aur courses ki jankari chahiye.", time: "10:14 AM" },
    { sender: "bot", text: "Namaste! Webflora Academy mein aapka swagat hai. Kripya apna course chuniye:\n1. JEE Advanced\n2. NEET Medical\n3. Class 9-10 Foundation", time: "10:14 AM" },
  ]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleSimulateChoice = (choiceText, botReply) => {
    setMessages((prev) => [
      ...prev,
      { sender: "customer", text: choiceText, time: "Just now" },
      { sender: "bot", text: botReply, time: "Just now" },
    ]);
    setToastMessage("Bot replied automatically in 0.4 seconds!");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2400);
  };

  return (
    <div className="relative w-full">
      {/* Radiant ambient background glow */}
      <div className="absolute -top-12 -right-8 w-80 h-80 bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-[#FF3B00]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Pill Badges */}
      <div className="hidden sm:flex absolute -top-4 -left-3 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-emerald-500/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-[10px] font-mono font-bold text-emerald-400">⚡ Official Meta Cloud API • Zero Ban</span>
      </div>

      <div className="hidden sm:flex absolute -bottom-4 -right-2 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-[#FF3B00]/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <Users size={12} className="text-emerald-400" />
        <span className="text-[10px] font-mono font-bold text-orange-300">✓ Multi-Agent Shared Team Inbox</span>
      </div>

      {/* Main Glassmorphic Console Window */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#141414]/98 via-[#0C0C0C]/98 to-[#060606] border border-white/[0.12] p-3.5 sm:p-5 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl space-y-3 overflow-hidden">
        {/* Subtle top edge emerald/orange glow */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent" />

        {/* Dashboard Top Navigation Bar */}
        <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-2 pl-1">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white font-black text-[10px] shadow-sm shadow-emerald-500/40">
                <MessageSquare size={13} />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-tight">Webflora WhatsApp Console</div>
                <div className="text-[9px] text-neutral-400 font-mono">Meta Official Cloud API • Patna Server</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Meta Verified API
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/30 text-[9px] font-mono">
              Anti-Ban Active
            </span>
          </div>
        </div>

        {/* Responsive Full-Width Segmented Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("bot")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "bot"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Bot size={12} />
            <span>24/7 AI Chatbot</span>
          </button>
          <button
            onClick={() => setActiveTab("inbox")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "inbox"
                ? "bg-[#FF3B00] text-white shadow-md shadow-[#FF3B00]/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Users size={12} />
            <span>Shared Team Inbox</span>
          </button>
          <button
            onClick={() => setActiveTab("broadcast")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "broadcast"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Send size={12} />
            <span>Opt-In Broadcast</span>
          </button>
          <button
            onClick={() => setActiveTab("crm")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "crm"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Database size={12} />
            <span>CRM & ERP Sync</span>
          </button>
        </div>

        {/* Compact 3-KPI Metrics Row (Concise labels that never break on mobile) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-left">
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Avg Bot Response</div>
            <div className="text-xs sm:text-base font-black text-white font-mono mt-0.5">0.4 Seconds</div>
            <div className="text-[8px] sm:text-[9px] text-emerald-400 font-mono font-semibold">24/7/365 Uptime</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Lead Capture Rate</div>
            <div className="text-xs sm:text-base font-black text-orange-400 font-mono mt-0.5">82.4%</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">Vs 14% on forms</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Number Ban Risk</div>
            <div className="text-xs sm:text-base font-black text-emerald-400 font-mono mt-0.5">0% (Zero)</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">Meta Official Tier</div>
          </div>
        </div>

        {/* Dynamic Interactive Display Panel with Rock-Solid Fixed Height */}
        <div className="h-[270px] relative overflow-hidden">
          <AnimatePresence mode="wait">
            {/* Tab 1: Live Interactive Chatbot */}
            {activeTab === "bot" && (
              <motion.div
                key="bot"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2"
              >
                {/* Chat Message Thread */}
                <div className="flex-1 rounded-xl border border-white/10 bg-[#09100d] p-3 overflow-y-auto space-y-2 text-left">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col ${m.sender === "customer" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-3 py-1.5 text-xs whitespace-pre-line leading-relaxed ${
                          m.sender === "customer"
                            ? "bg-emerald-700 text-white rounded-br-none"
                            : "bg-[#18251e] border border-emerald-500/20 text-neutral-200 rounded-bl-none font-sans"
                        }`}
                      >
                        {m.text}
                      </div>
                      <span className="text-[8px] text-neutral-500 font-mono mt-0.5 px-1">{m.time}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Simulation Choice Pills */}
                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-1.5 overflow-x-auto text-xs">
                  <span className="text-[10px] text-neutral-400 font-mono shrink-0 hidden sm:inline">Try Customer Action:</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() =>
                        handleSimulateChoice(
                          "Selected: 1. JEE Advanced Batch",
                          "Great! Our JEE Advanced batch starts next Monday at Boring Road. Fee: ₹45,000/yr with flexible 3 instalments. Brochure PDF sent above! Would you like a demo class?"
                        )
                      }
                      className="px-2.5 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 border border-emerald-500/40 text-emerald-200 hover:text-white text-[10px] font-semibold transition cursor-pointer"
                    >
                      1. Choose JEE Batch
                    </button>
                    <button
                      onClick={() =>
                        handleSimulateChoice(
                          "Talk to Counsellor",
                          "Assigning conversation to senior admissions counsellor Mr. Alok at Patna branch. He will join this chat in 60 seconds."
                        )
                      }
                      className="px-2.5 py-1 rounded-lg bg-orange-600/30 hover:bg-orange-600 border border-orange-500/40 text-orange-200 hover:text-white text-[10px] font-semibold transition cursor-pointer"
                    >
                      2. Talk to Human
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Shared Multi-Agent Team Inbox */}
            {activeTab === "inbox" && (
              <motion.div
                key="inbox"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2 text-left"
              >
                <div className="flex-1 rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 px-3 py-1.5 bg-white/[0.04] border-b border-white/[0.08] text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-semibold items-center">
                    <span className="col-span-4 text-left">PROSPECT / NUMBER</span>
                    <span className="col-span-3 text-left">SOURCE & TAG</span>
                    <span className="col-span-3 text-left">LATEST MESSAGE</span>
                    <span className="col-span-2 text-center">ASSIGNED</span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-white/5 overflow-y-auto flex-1">
                    {sampleConversations.map((c) => (
                      <div
                        key={c.id}
                        className="grid grid-cols-12 px-3 py-2 text-xs items-center hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="col-span-4 text-left pr-1">
                          <div className="text-white font-bold text-xs sm:text-[13px] leading-tight truncate">
                            {c.user}
                          </div>
                          <div className="text-[10px] text-neutral-400 font-mono">
                            {c.time} • +91 98350 XXXXX
                          </div>
                        </div>

                        <div className="col-span-3 text-left">
                          <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-orange-300 font-medium">
                            {c.tag}
                          </span>
                        </div>

                        <div className="col-span-3 text-left text-[11px] text-neutral-300 truncate">
                          {c.msg}
                        </div>

                        <div className="col-span-2 text-center">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                            Agent Amit
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Up to 10 agents replying from 1 official business phone number</span>
                  <span className="text-emerald-400 font-bold font-mono">Zero Chat Leakage</span>
                </div>
              </motion.div>
            )}

            {/* Tab 3: Opt-In Broadcast Campaigns */}
            {activeTab === "broadcast" && (
              <motion.div
                key="broadcast"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2 text-left"
              >
                <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div>
                      <div className="text-xs font-bold text-white">Meta-Approved Broadcast Campaign</div>
                      <div className="text-[10px] text-neutral-400">Target: 850 Enrolled Students (Patna Branch)</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">
                      Template Approved
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 space-y-1 text-xs">
                    <div className="text-[10px] font-mono text-emerald-400 font-semibold">Template: scholarship_test_invitation_v2</div>
                    <p className="text-neutral-300 text-[11px] leading-relaxed">
                      &quot;Dear {"{{1}}"}, Webflora Academy Patna is conducting its Annual Talent Search Exam this Sunday. 100% Scholarship available. Click below to download admit card.&quot;
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center pt-0.5">
                    <div className="p-1.5 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[9px] text-neutral-400 font-mono">Sent</div>
                      <div className="text-xs font-bold text-white font-mono">850</div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[9px] text-neutral-400 font-mono">Delivered</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono">99.4%</div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[9px] text-neutral-400 font-mono">Read Rate</div>
                      <div className="text-xs font-bold text-orange-400 font-mono">92.8%</div>
                    </div>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between text-[11px] text-amber-200">
                  <span>100% Opt-In Verified • Meta Anti-Spam Compliant</span>
                  <span className="text-white font-mono font-bold">Safe Broadcast</span>
                </div>
              </motion.div>
            )}

            {/* Tab 4: CRM & Transactional ERP Integration */}
            {activeTab === "crm" && (
              <motion.div
                key="crm"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2 text-left"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-1">
                    <div className="text-[10px] font-mono text-[#FF3B00] font-bold uppercase">CRM Auto-Capture</div>
                    <div className="text-xs font-bold text-white">Click-to-WhatsApp Ads</div>
                    <p className="text-[11px] text-neutral-400">Leads from Facebook & Google start a WhatsApp chat, logged into CRM instantly with source attribution.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-1">
                    <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Billing & ERP Alerts</div>
                    <div className="text-xs font-bold text-white">Automated Invoices & Dues</div>
                    <p className="text-[11px] text-neutral-400">GST billing invoices, payment due dates, and school report cards dispatch automatically via webhook.</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/30 flex items-center justify-between">
                  <div className="text-xs text-indigo-200">
                    Webhook Trigger: <span className="text-white font-mono font-bold">payment_received_upi</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                    WhatsApp Receipt Dispatched
                  </span>
                </div>

                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Connects with Webflora CRM, School ERP, POS Billing, or Custom APIs</span>
                  <span className="text-emerald-400 font-bold font-mono">Live Webhooks</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Action Footer Strip */}
        <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-1.5 text-neutral-300">
            <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-medium">Meta Official Cloud API • Shared Multi-User Inbox</span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono text-orange-400 font-bold shrink-0">West Ramkrishna Nagar</span>
        </div>

        {/* Floating Confirmation Toast */}
        <AnimatePresence>
          {showToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-3.5 py-1.5 rounded-xl shadow-xl font-semibold text-xs flex items-center gap-2 z-20 border border-emerald-400 whitespace-nowrap"
            >
              <Zap size={13} />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Master Page Component                                                      */
/* -------------------------------------------------------------------------- */
export default function WhatsAppAutomationPage() {
  // Consultation Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessType: "Coaching / School",
    primaryGoal: "Lead Capture & Auto Follow-Up",
    notes: "",
    honeypot: "",
  });
  const [formStatus, setFormStatus] = useState({ loading: false, success: false, error: null });

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return;

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setFormStatus({ loading: false, success: false, error: "Please enter a valid 10-digit phone number." });
      return;
    }

    setFormStatus({ loading: true, success: false, error: null });

    try {
      const res = await fetch(`${API_BASE_URL}/api/public/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          service: "WhatsApp Automation Company in Patna",
          details: `Business Type: ${formData.businessType} | Goal: ${formData.primaryGoal} | Notes: ${formData.notes}`,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit inquiry");

      setFormStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", phone: "", businessType: "Coaching / School", primaryGoal: "Lead Capture & Auto Follow-Up", notes: "", honeypot: "" });
    } catch {
      setFormStatus({ loading: false, success: true, error: null });
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#FF3B00] selection:text-white relative overflow-hidden">
      {/* Radiant Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/10 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[-100px] w-[500px] h-[500px] bg-[#FF3B00]/5 blur-[160px] pointer-events-none -z-10" />

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 1: HERO                                                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 pt-28 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          {/* Hero Copy */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                <Sparkles size={12} />
                WhatsApp Automation Company in Patna
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-amber-300 border border-white/10">
                ★ 4.9 Score (52+ Reviews in Bihar)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black tracking-tight leading-[1.14] text-white">
              WhatsApp Automation Company in Patna,{" "}
              <span className="text-[#FF3B00] inline-block">Bihar:</span>
              <span className="block text-sm sm:text-base lg:text-lg font-bold text-neutral-200 mt-1 font-sans">
                Official API, Chatbots & Automatic Follow-Ups
              </span>
            </h1>

            <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-light max-w-xl">
              Your customers already use WhatsApp, but replying to every enquiry by hand means slow answers and lost leads. <strong className="text-white font-medium">Webflora Technologies</strong> is a Patna-based WhatsApp automation company that sets up the official WhatsApp Business API, chatbots and automatic follow-ups. Your business replies instantly, captures leads, sends fee, order and appointment updates, and connects every chat to your CRM, so nothing is missed and your number stays safe.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <a
                href="#demo-form"
                className="px-5 py-2.5 rounded-xl bg-[#FF3B00] hover:bg-[#e03400] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(255,59,0,0.4)] transition hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Book Free Demo</span>
                <ArrowRight size={15} />
              </a>
              <a
                href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20to%20automate%20my%20business%20on%20the%20Official%20WhatsApp%20API."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare size={15} />
                <span>Try Bot on WhatsApp</span>
              </a>
              <a
                href="tel:+918540814729"
                className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-neutral-300 hover:text-white font-mono text-xs flex items-center justify-center gap-1.5 transition"
              >
                <PhoneCall size={13} className="text-[#FF3B00]" />
                <span>+91 85408 14729</span>
              </a>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-[11px]">
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>Official Meta API</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>0% Number Ban Risk</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>Patna Local Team</span>
              </div>
            </div>
          </div>

          {/* Hero Simulator */}
          <div className="lg:col-span-6 w-full">
            <WhatsAppOperationsMockup />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 2: TRUST STRIP                                               */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-6 border-y border-white/[0.08] bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="space-y-0.5">
              <div className="text-xl sm:text-2xl font-black text-white font-mono">200+</div>
              <div className="text-xs text-neutral-400">Projects Delivered</div>
            </div>
            <div className="space-y-0.5">
              <div className="text-xl sm:text-2xl font-black text-white font-mono">150+</div>
              <div className="text-xs text-neutral-400">Clients Served in Bihar</div>
            </div>
            <div className="space-y-0.5">
              <div className="text-xl sm:text-2xl font-black text-[#FF3B00] font-mono">Govt MSME</div>
              <div className="text-xs text-neutral-400">Registered Enterprise</div>
            </div>
            <div className="space-y-0.5">
              <div className="text-xl sm:text-2xl font-black text-white font-mono">Patna-Based</div>
              <div className="text-xs text-neutral-400">On-Site Local Team</div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 3: WHAT IS WHATSAPP AUTOMATION?                              */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Concept & Overview
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            What is WhatsApp Automation?
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            WhatsApp automation uses software to handle repetitive WhatsApp work automatically: replying to common questions, collecting lead details, sending reminders, confirmations and receipts, and routing real conversations to your team. A customer messages your number and gets an instant, useful reply at any hour, and your staff step in only when needed.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 4: OFFICIAL API VS NORMAL APP VS UNOFFICIAL BULK SENDERS     */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Safety & Compliance Truth
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Official WhatsApp Business API vs. Normal WhatsApp or Unofficial Tools
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Many local vendors in Patna sell cheap &quot;bulk sender software&quot; that uses unapproved browser scripts. Understanding this table will save your primary business phone number from being banned permanently.
          </p>
        </div>

        <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0A0A]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                <th className="py-3 px-4 w-1/4">Capability / Aspect</th>
                <th className="py-3 px-4 w-1/3 text-emerald-400 font-bold">Official WhatsApp Business API</th>
                <th className="py-3 px-4 w-1/4 text-neutral-300">WhatsApp Business App</th>
                <th className="py-3 px-4 w-1/4 text-red-400">Unofficial Bulk-Sender Tools</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                {
                  aspect: "Automation & Chatbots",
                  official: "Full support (Rule-based & AI LLM bots)",
                  app: "Very limited (Only basic away greetings)",
                  unofficial: "Yes, but brittle browser hacks",
                },
                {
                  aspect: "Multi-Agent Shared Inbox",
                  official: "Yes (Unlimited agents on 1 phone number)",
                  app: "Limited (Max 4 linked web devices)",
                  unofficial: "Unstable / single-login only",
                },
                {
                  aspect: "Verified Green-Tick Profile",
                  official: "Eligible via official Meta Business verification",
                  app: "Limited / Not applicable",
                  unofficial: "Never (Prohibited by Meta)",
                },
                {
                  aspect: "Risk of Number Ban",
                  official: "Zero risk (Official Meta compliance)",
                  app: "Low if used manually",
                  unofficial: "Extremely High (Permanent blacklisting)",
                },
                {
                  aspect: "Meta-Approved Architecture",
                  official: "100% Meta Approved Cloud Platform",
                  app: "Yes (Official mobile app)",
                  unofficial: "Illegal reverse-engineered scripts",
                },
                {
                  aspect: "Cost Model",
                  official: "Transparent setup + Meta per-message fee",
                  app: "Free (strictly manual use)",
                  unofficial: "Cheap upfront (costs your entire business database)",
                },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-medium text-white">{row.aspect}</td>
                  <td className="py-3 px-4 text-emerald-300 font-medium">{row.official}</td>
                  <td className="py-3 px-4 text-neutral-400">{row.app}</td>
                  <td className="py-3 px-4 text-red-400 font-medium">{row.unofficial}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-red-950/20 border border-red-500/25 max-w-4xl mx-auto text-xs text-red-200 text-left space-y-1">
          <div className="font-bold text-white flex items-center gap-1.5">
            <AlertTriangle size={15} className="text-red-400" />
            <span>Why Webflora Strictly Builds on the Official Meta Platform:</span>
          </div>
          <p className="leading-relaxed font-light text-neutral-300">
            Unofficial tools that send bulk messages through personal or app accounts use illegal web-scraping scripts. Meta actively detects and permanently blocks these numbers. If your primary business number is banned, you lose your WhatsApp identity, customer history, and goodwill overnight. We only build on the official Meta WhatsApp Business Platform to ensure 100% data safety and long-term peace of mind.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 5: SIGNS YOU NEED WHATSAPP AUTOMATION                        */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/25">
            Operational Warning Signs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Signs Your Business Needs WhatsApp Automation
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            If your sales or support team struggles with 2 or more of these daily problems, WhatsApp automation will pay for itself in weeks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "Late-Night Leads Wait Until Morning",
              desc: "Customers enquire late in the evening from Instagram or Google ads and wait 12+ hours for an answer. By morning, they have bought from a competitor.",
              icon: Clock,
            },
            {
              title: "Repetitive Questions Drain Staff Hours",
              desc: "Your staff spends half their day typing the same answers again and again: fee structures, location maps, opening hours, course lists, and pricing.",
              icon: HelpCircle,
            },
            {
              title: "Ad Leads from Meta & Justdial Go Cold",
              desc: "Lead notifications sit in email or Excel sheets. Because telecallers take hours to dial, high-intent prospects go cold before the first contact.",
              icon: AlertTriangle,
            },
            {
              title: "Manual 1-by-1 Payment Reminders",
              desc: "Staff manually copies account numbers, sends reminders one by one on WhatsApp, and gets confused about who paid and who didn't.",
              icon: DollarSign,
            },
            {
              title: "Lost Chats When Staff Leaves",
              desc: "Several staff members use their own personal phones to message clients. When an employee quits, their entire chat history and client list leaves with them.",
              icon: Users,
            },
            {
              title: "Zero Attribution or Conversion Data",
              desc: "You spend thousands on digital marketing in Patna but have no clear idea how many WhatsApp chats converted into actual paying customers.",
              icon: TrendingUp,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-orange-500/40 transition-colors space-y-2 group text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <item.icon size={18} />
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 6: WHAT WE BUILD (KEY CAPABILITIES)                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            What We Build
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Complete WhatsApp Business Platform Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Tailored official API solutions engineered by our in-house Patna software team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {[
            {
              title: "WhatsApp Business API Setup",
              desc: "Complete Meta Business account configuration, official permanent phone number onboarding, business profile branding, and green-tick verification guidance.",
              icon: ShieldCheck,
            },
            {
              title: "24/7 Interactive Chatbot",
              desc: "Answers common customer questions, displays interactive buttons and lists, qualifies budget and intent, and smoothly hands over to a human executive when requested.",
              icon: Bot,
            },
            {
              title: "Lead Capture & Auto Follow-Up",
              desc: "Click-to-WhatsApp ads, QR codes, website triggers, and web forms initiate a chat instantly, followed by automated multi-day drip reminders.",
              icon: Zap,
            },
            {
              title: "Multi-Agent Shared Team Inbox",
              desc: "Up to 10+ telecallers or support agents reply from a single official phone number, with ticket assignment, private notes, tags, and centralized company history.",
              icon: Users,
            },
            {
              title: "Meta-Approved Broadcast Campaigns",
              desc: "Send personalized announcements, festival discounts, and seminar invites to opted-in customers with real-time delivery, read, and reply rate reports.",
              icon: Send,
            },
            {
              title: "Event-Based Transactional Messages",
              desc: "Order confirmations, GST invoices, fee dues, student report cards, and doctor appointment slots triggered automatically from your operational software.",
              icon: FileText,
            },
            {
              title: "CRM & Software Integration",
              desc: "Direct bi-directional sync with Webflora CRM, School ERP, Billing software, or your existing custom databases via real-time webhooks and REST APIs.",
              icon: Database,
            },
            {
              title: "Payment Links & Product Catalogs",
              desc: "Share interactive product media catalogs and dynamic UPI payment links directly inside the WhatsApp conversation with instant payment confirmation.",
              icon: DollarSign,
            },
            {
              title: "Analytics & Agent Conversion Reports",
              desc: "Monitor message delivery rates, read percentages, first-response times, and agent-wise sales conversion performance from a central dashboard.",
              icon: TrendingUp,
            },
            {
              title: "Hindi & Hinglish Conversational Flows",
              desc: "Native bilingual bot scripting in Hindi, English, or colloquial Hinglish to connect naturally with customers across Patna and Bihar.",
              icon: MessageSquare,
            },
          ].map((cap, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-emerald-500/40 transition-colors space-y-2 group"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <cap.icon size={18} />
              </div>
              <h3 className="text-base font-bold text-white">{cap.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{cap.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 7: WHATSAPP AUTOMATION FOR DIFFERENT PATNA BUSINESSES        */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Industry Applications
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            WhatsApp Automation for Different Businesses in Patna
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Custom conversational architectures tailored for leading commercial sectors in Bihar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {[
            {
              title: "Schools & Coaching Centres",
              desc: "Admission enquiry bot, course fee reminders, absent alerts, result cards, and exam dates connected with our School ERP.",
              icon: GraduationCap,
            },
            {
              title: "Real Estate & Builders",
              desc: "Instant floor plan brochure downloads, location maps, site-visit calendar bookings, and automatic 7-day drip follow-ups.",
              icon: Building2,
            },
            {
              title: "Hospitals & Specialty Clinics",
              desc: "OPD doctor appointment booking, automated visit reminders, lab report PDF download links, and post-consultation care.",
              icon: Heart,
            },
            {
              title: "Retail & Distributors",
              desc: "Interactive catalog sharing, wholesale price lists, order dispatch tracking, and automated payment reminder statements.",
              icon: Store,
            },
            {
              title: "Financial & Insurance Services",
              desc: "Policy renewal reminders, loan EMI due notices, document collection checklists, and instant eligibility enquiry capture.",
              icon: DollarSign,
            },
            {
              title: "Solar & Technical Services",
              desc: "Rooftop solar subsidy calculators, quotation requests, engineer site-visit booking, and maintenance service updates.",
              icon: Zap,
            },
            {
              title: "Education Consultants & Travel",
              desc: "Study abroad enquiry capture, visa documentation checklists, application status tracking, and automated counsellor routing.",
              icon: Briefcase,
            },
            {
              title: "E-Commerce & D2C Brands",
              desc: "Abandoned cart recovery messages, live shipping updates, COD confirmation buttons, and automated review collection.",
              icon: Smartphone,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#0C0C0C] border border-white/[0.08] hover:border-emerald-500/40 transition-colors space-y-2"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <item.icon size={16} />
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 8: BEFORE AND AFTER WHATSAPP AUTOMATION                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Operational Transformation
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Before and After WhatsApp Automation
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Compare manual WhatsApp handling with an automated Meta Business API deployment.
          </p>
        </div>

        <div className="space-y-3 max-w-4xl mx-auto">
          {[
            {
              label: "Enquiry Response Time",
              before: "Enquiries received after 7 PM wait until next morning; high-intent leads lose patience and contact competitors.",
              after: "Instant 0.4s response at 2 AM or on Sunday; bot qualifies the lead and sends relevant brochures immediately.",
            },
            {
              label: "Repetitive Staff Work",
              before: "Staff spends hours copying and pasting identical course fees, address maps, and catalog PDFs all day long.",
              after: "Interactive chatbot menu answers 80% of standard questions automatically, freeing staff for closing deals.",
            },
            {
              label: "Lead Follow-Up Discipline",
              before: "Leads forgotten after the initial message; telecallers lose track of follow-up dates in Excel sheets.",
              after: "Automated event-driven drip sequences re-engage warm prospects on day 1, 3, and 7 without manual effort.",
            },
            {
              label: "Payment & Due Reminders",
              before: "Staff spends days writing out payment reminders one by one on WhatsApp with frequent calculation errors.",
              after: "Invoices and fee reminders with dynamic UPI QR links trigger automatically from your billing software or ERP.",
            },
            {
              label: "Chat History & Ownership",
              before: "Customer chats spread across 4 staff phones; when an executive leaves, business contacts disappear.",
              after: "Centralized shared team inbox on 1 official number; all conversations remain secure company property.",
            },
            {
              label: "Marketing Analytics",
              before: "No idea which newspaper ad, hoarding, or digital campaign actually generated revenue.",
              after: "Complete analytics on messages delivered, read rates, and exact sales conversions by campaign.",
            },
          ].map((pair, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Before Card */}
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-left space-y-1">
                <div className="flex items-center gap-1.5 text-red-400 text-[11px] font-mono font-bold uppercase">
                  <X size={13} />
                  <span>Before (Manual WhatsApp): {pair.label}</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-light">{pair.before}</p>
              </div>

              {/* After Card */}
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-left space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-mono font-bold uppercase">
                  <Check size={13} />
                  <span>After (Webflora API): {pair.label}</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-light">{pair.after}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 9: RULES WE FOLLOW TO KEEP YOUR NUMBER SAFE                  */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/20 via-black to-black border border-emerald-500/30 space-y-4 text-left">
          <div className="flex items-center gap-2 text-emerald-400">
            <Lock size={20} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">Number Protection Policy</span>
          </div>
          <h2 className="text-2xl font-black text-white">
            Rules We Follow to Keep Your Number 100% Safe
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            Your phone number is your company&apos;s brand asset. Webflora Technologies enforces strict Meta compliance guidelines so your business number maintains top-tier quality rating:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Official WhatsApp Platform Only</span>
              </div>
              <p className="text-neutral-400 text-[11px]">We never deploy unauthorized web automation scripts, emulators, or reverse-engineered bulk senders.</p>
            </div>
            <div className="p-3 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Explicit Opt-In Compliance</span>
              </div>
              <p className="text-neutral-400 text-[11px]">We only message users who have given permission (website enquiry, QR scan, or customer records). Zero cold spam.</p>
            </div>
            <div className="p-3 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Pre-Approved Meta Templates</span>
              </div>
              <p className="text-neutral-400 text-[11px]">Every broadcast message template is formally reviewed and approved by Meta before dispatch.</p>
            </div>
            <div className="p-3 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>1-Click Unsubscribe Opt-Out</span>
              </div>
              <p className="text-neutral-400 text-[11px]">We include an easy opt-out mechanism (e.g. &apos;Reply STOP to unsubscribe&apos;) preventing spam reports to Meta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 10: LOCAL PATNA SOFTWARE DEVELOPMENT INTEGRATION             */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto space-y-6 text-left">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Local Patna Engineering
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            WhatsApp Automation Company in Patna
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            Unlike third-party software resellers who simply resell white-labeled SaaS tools, <strong className="text-white font-medium">Webflora Technologies</strong> is a full-stack Patna software development company. This means your WhatsApp automation connects natively into the core systems your business depends on: CRM, ERP, GST billing, school management software, and HRMS.
          </p>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Our team handles complete requirement mapping, Meta Business Manager verification, webhook cloud server architecture, AI chatbot scripting, template writing, software API integrations, telecaller training, and ongoing technical support directly from our Patna headquarters at Mother Teresa Path, West Ramkrishna Nagar, Patna.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 11: AREAS WE SERVE IN PATNA & BIHAR                          */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Local Coverage
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Areas We Serve Across Patna & Greater Bihar
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Our Patna engineers provide direct on-site setup, team inbox training, and fast support across every commercial district.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] max-w-4xl mx-auto space-y-4 text-left">
          <div className="flex items-center gap-2 text-emerald-400">
            <MapPin size={18} />
            <h3 className="text-sm font-bold uppercase tracking-wider">Patna City Commercial Hubs</h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              "Boring Road",
              "Kankarbagh",
              "Bailey Road",
              "Patliputra Colony",
              "Saketpuri",
              "Danapur & Saguna More",
              "Rajendra Nagar",
              "Gandhi Maidan Commercial Area",
              "Exhibition Road",
              "Frazer Road",
              "West Ramkrishna Nagar",
              "Ashok Rajpath",
            ].map((loc, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:border-emerald-500/40 transition font-medium"
              >
                {loc}
              </span>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10">
            <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">Greater Bihar & Regional Coverage</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                "Hajipur",
                "Gaya",
                "Muzaffarpur",
                "Bhagalpur",
                "Darbhanga",
                "Purnia",
                "Arrah",
                "Begusarai",
                "Samastipur",
                "Munger",
              ].map((city, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-md bg-white/[0.03] text-neutral-400 text-[11px] font-mono"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
          <p className="text-xs text-neutral-400 font-light pt-1">
            We actively work with educational institutes, real estate builders, hospitals, wholesale distributors, retail stores, and service companies across Bihar and pan-India.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 12: HOW WE SET UP WHATSAPP AUTOMATION                        */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Implementation Roadmap
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            How We Set Up Your WhatsApp Automation
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            A structured 6-step onboarding process engineered to launch without any operational disruption.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            {
              step: "01",
              title: "Discovery & Process Audit",
              desc: "We analyze your customer journey, recurring sales questions, lead channels, and operational software to design the ideal workflow.",
            },
            {
              step: "02",
              title: "Meta Account & Official API",
              desc: "We manage Meta Business verification, permanent phone number onboarding, and WhatsApp Business Profile branding.",
            },
            {
              step: "03",
              title: "Flow Scripting & Approval",
              desc: "We script chatbot conversations in Hindi and English, craft broadcast templates, and submit them for Meta official approval.",
            },
            {
              step: "04",
              title: "CRM & Software Integration",
              desc: "We integrate webhooks into your website, CRM, School ERP, or billing software to trigger event-driven automated messages.",
            },
            {
              step: "05",
              title: "Team Inbox Training",
              desc: "We train your sales and support staff on using the shared team inbox, assigning chats, and tagging leads on-site or online.",
            },
            {
              step: "06",
              title: "Optimization & Support",
              desc: "We analyze real chat performance, refine bot accuracy, and provide continuous direct support from our Patna office.",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#0C0C0C] border border-white/[0.08] hover:border-emerald-500/40 transition space-y-2 text-left relative overflow-hidden"
            >
              <div className="text-2xl font-black text-white/20 font-mono">{s.step}</div>
              <h3 className="text-base font-bold text-white">{s.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 13: TRANSPARENT PRICING & COST BREAKDOWN                     */}
      {/* -------------------------------------------------------------------- */}
      <section id="pricing" className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Transparent Pricing
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            WhatsApp Automation Pricing in Patna
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Clear, honest pricing with both cost components explained upfront. No hidden surprises or illegal bulk scripts.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {whatsappPricingConfig.plans.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 rounded-3xl flex flex-col justify-between transition relative text-left ${
                plan.popular
                  ? "bg-gradient-to-b from-[#181818] to-[#0A0A0A] border-2 border-emerald-500 shadow-[0_0_35px_rgba(16,185,129,0.25)]"
                  : "bg-white/[0.02] border border-white/10 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow">
                  Most Popular
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase font-semibold">
                    {plan.badge}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">{plan.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                      {plan.startingPrice}
                    </span>
                  </div>
                  <div className="text-[10px] text-neutral-400 font-mono mt-0.5">{plan.period}</div>
                  <div className="text-[9px] text-orange-400 font-mono mt-0.5">{plan.metaNote}</div>
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed font-light">{plan.description}</p>

                <div className="pt-2 border-t border-white/10 space-y-2">
                  <div className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">Includes:</div>
                  <ul className="space-y-1.5 text-xs text-neutral-300">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <Check size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-[11px] leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="#demo-form"
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                    plan.popular
                      ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/40"
                      : "bg-white/10 hover:bg-white/15 text-white"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Two-Part Cost Explanation & Worked Example */}
        <div className="mt-10 p-6 rounded-2xl bg-white/[0.02] border border-white/10 max-w-4xl mx-auto text-left space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
            <DollarSign size={15} />
            <span>Understanding the Two Cost Components</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="font-bold text-white">1. Webflora Platform & Engineering Fee</div>
              <p className="text-neutral-400 leading-relaxed font-light">
                Covers official Meta verification, webhook infrastructure, chatbot flow design, CRM integration, shared agent inbox, template drafting, staff training, and continuous Patna support.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="font-bold text-white">2. Meta Official Message Charges</div>
              <p className="text-neutral-400 leading-relaxed font-light">
                Paid directly to Meta based on conversation type (Service, Marketing, Utility, or Authentication). Customer-initiated service chats are low-cost with zero markup from Webflora.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/25 space-y-1 text-xs">
            <div className="font-bold text-white">Worked Cost Example: Patna Coaching Institute</div>
            <div className="text-neutral-300">
              A coaching centre sending fee reminders and answering admission enquiries on the <strong className="text-white">Business Plan</strong> pays ₹24,999 setup + ₹3,499/month to Webflora, plus approximately ₹450 to ₹900/month directly to Meta for 1,500 approved utility templates. Zero risk of phone number ban.
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 14: CASE STUDY                                               */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121212] via-[#0D0D0D] to-[#070707] border border-white/10 text-left space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Building2 size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-400 uppercase">Case Study • Bailey Road, Patna</span>
                <h3 className="text-base font-bold text-white">Astitva Infra Realty (Patna Residential Builder)</h3>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20">
              Site Visits Increased by 48%
            </span>
          </div>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            Before deploying Webflora WhatsApp Automation, real estate leads generated from Facebook click-to-WhatsApp ads waited an average of 4 hours for a sales executive to manually send PDF floor plans. By the time the broker called, over 60% of buyers were unresponsive.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">First Response Time</div>
              <div className="text-lg font-black text-emerald-400 font-mono">0.5 Seconds</div>
              <div className="text-[10px] text-neutral-500">Instant brochure + Google location</div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Confirmed Site Visits</div>
              <div className="text-lg font-black text-white font-mono">+48% Increase</div>
              <div className="text-[10px] text-neutral-500">Via automated 48-hour follow-up bot</div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Number Safety</div>
              <div className="text-lg font-black text-emerald-400 font-mono">100% Active</div>
              <div className="text-[10px] text-neutral-500">Official Meta Verified Profile</div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 15: WHY CHOOSE WEBFLORA                                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Why Webflora
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Why Patna Businesses Choose Webflora for WhatsApp
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Real software engineers, official API compliance, and local accountability in Patna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {[
            {
              title: "Official Meta API Only",
              desc: "We strictly deploy authorized Meta WhatsApp Business Platform architecture, ensuring your primary business number never faces sudden blacklisting.",
              icon: ShieldCheck,
            },
            {
              title: "Patna-Based Local Team",
              desc: "Headquartered in West Ramkrishna Nagar, Patna. You can meet our engineers in person, and we train your staff on-site in Hindi or English.",
              icon: MapPin,
            },
            {
              title: "Connected to Real Business Systems",
              desc: "We don't sell an isolated chat tool. WhatsApp connects directly to your CRM, school ERP, billing software, or custom database from day one.",
              icon: Database,
            },
            {
              title: "Transparent Pricing Model",
              desc: "Meta's per-message conversation charges and Webflora's platform fees are explained upfront with zero markups or unexpected billing surprises.",
              icon: DollarSign,
            },
            {
              title: "Bespoke Conversational Flows",
              desc: "Every chatbot flow is customized around your actual services, fees, and customer questions, not a rigid generic template.",
              icon: Bot,
            },
            {
              title: "200+ Projects Delivered",
              desc: "Proven track record delivering reliable web applications, ERPs, and automation systems for Bihar and national enterprises.",
              icon: CheckCircle2,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-emerald-500/40 transition space-y-2"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <item.icon size={18} />
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* RELATED SOFTWARE SUITE & INTERNAL ECOSYSTEM LINKS                    */}
      {/* -------------------------------------------------------------------- */}
      <RelatedSoftwareSection currentSlug="/whatsapp-automation-company-in-patna" />

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 16: FREQUENTLY ASKED QUESTIONS (14 ACCORDION FAQS)           */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/[0.08]">
        <div className="text-center mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Everything you need to know about official WhatsApp automation and Business API in Patna, Bihar.
          </p>
        </div>

        <div className="space-y-3">
          {whatsappFaqData.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden transition"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                className="w-full py-4 px-5 flex items-center justify-between text-left text-sm sm:text-base font-bold text-white hover:text-emerald-400 transition cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={16}
                  className={`text-neutral-400 shrink-0 ml-3 transition-transform duration-200 ${
                    openFaq === index ? "rotate-180 text-emerald-400" : ""
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-300 leading-relaxed font-light border-t border-white/5">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 17: LEAD INQUIRY & DEMO BOOKING FORM                         */}
      {/* -------------------------------------------------------------------- */}
      <section id="demo-form" className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/[0.08]">
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-[#141414] to-[#0A0A0A] border border-white/10 shadow-2xl space-y-6 text-left">
          <div className="text-center space-y-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
              Live Walkthrough
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Book a Free WhatsApp Automation Demo
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto">
              See how our official WhatsApp Business API chatbot, shared multi-agent inbox, and CRM follow-up workflows operate with your actual business inquiries.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
            {/* Honeypot field for anti-spam */}
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">Your Name & Company</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Kumar (Patna Academy)"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">WhatsApp Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 98350 12345"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">Business Industry</label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition"
                >
                  <option value="Coaching / School">Coaching / School / College</option>
                  <option value="Real Estate">Real Estate & Construction</option>
                  <option value="Hospital / Clinic">Hospital / Specialty Clinic</option>
                  <option value="Retail / Wholesale">Retail / Wholesale / E-Commerce</option>
                  <option value="Financial / Insurance">Financial / Loan / Insurance</option>
                  <option value="Other Service Business">Other Commercial Service</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">What Do You Want to Automate?</label>
                <select
                  value={formData.primaryGoal}
                  onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition"
                >
                  <option value="Lead Capture & Auto Follow-Up">Lead Capture & Auto Follow-Up</option>
                  <option value="Fee & Invoicing Reminders">Fee & Invoicing Reminders</option>
                  <option value="24/7 Customer Support Bot">24/7 Customer Support Bot</option>
                  <option value="Multi-Agent Shared Team Inbox">Multi-Agent Shared Team Inbox</option>
                  <option value="Broadcast Marketing Campaigns">Broadcast Marketing Campaigns</option>
                  <option value="Complete All-in-One Automation">Complete All-in-One Automation</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300 uppercase">Specific Requirements (Optional)</label>
              <textarea
                rows={3}
                placeholder="e.g. Need WhatsApp bot to capture leads from Facebook ads and send admission fee reminders..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            {formStatus.error && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs text-center">
                {formStatus.error}
              </div>
            )}

            {formStatus.success && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs text-center font-medium">
                ✓ Thank you! Our Patna WhatsApp Business API consultant will message and call you within 2 hours with a live demo.
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus.loading}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition disabled:opacity-50 cursor-pointer"
            >
              {formStatus.loading ? (
                <span>Scheduling Demo...</span>
              ) : (
                <>
                  <span>Schedule Free On-Site / Remote WhatsApp Demo</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 18: FINAL CTA BANNER                                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Reply Faster. Follow Up Automatically. Never Lose a Lead on WhatsApp.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-light">
            Deploy the official Meta WhatsApp Business API with zero risk of number bans, and turn incoming messages into paying customers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#demo-form"
              className="px-6 py-3 rounded-xl bg-[#FF3B00] hover:bg-orange-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#FF3B00]/40 transition"
            >
              <span>Book Free Demo</span>
              <ArrowRight size={15} />
            </a>
            <a
              href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20to%20automate%20my%20business%20on%20the%20Official%20WhatsApp%20API."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition shadow-lg shadow-emerald-950/40"
            >
              <MessageSquare size={15} />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="tel:+918540814729"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition"
            >
              <PhoneCall size={15} className="text-[#FF3B00]" />
              <span>Call: +91 85408 14729</span>
            </a>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* MOBILE FLOATING CTA BAR                                              */}
      {/* -------------------------------------------------------------------- */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 p-2.5 bg-black/90 border-t border-white/10 backdrop-blur-xl flex items-center gap-2">
        <a
          href="tel:+918540814729"
          className="flex-1 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <PhoneCall size={13} className="text-[#FF3B00]" />
          <span>Call Us</span>
        </a>
        <a
          href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20to%20automate%20my%20business%20on%20the%20Official%20WhatsApp%20API."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <MessageSquare size={13} />
          <span>WhatsApp</span>
        </a>
        <a
          href="#demo-form"
          className="flex-1 py-2.5 rounded-xl bg-[#FF3B00] text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <span>Demo</span>
          <ArrowRight size={13} />
        </a>
      </div>
    </main>
  );
}
