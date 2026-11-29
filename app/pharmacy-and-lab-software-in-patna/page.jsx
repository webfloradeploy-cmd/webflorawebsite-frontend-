"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Pill,
  FlaskConical,
  Receipt,
  FileText,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Smartphone,
  PhoneCall,
  ChevronDown,
  Clock,
  Layers,
  Database,
  Search,
  Check,
  X,
  Lock,
  MapPin,
  Building2,
  Heart,
  Briefcase,
  HelpCircle,
  QrCode,
  Share2,
  DollarSign,
  Printer,
  Users,
  Send,
  Zap,
  Activity,
  Microscope,
} from "lucide-react";

import { pharmacyPricingConfig } from "../../src/data/pharmacy-pricing";
import { pharmacyFaqData } from "../../src/data/pharmacy-faq";
import API_BASE_URL from "../config";
import RelatedSoftwareSection from "../Components/RelatedSoftwareSection";

/* -------------------------------------------------------------------------- */
/* Interactive Simulator: Pharmacy POS Billing & Pathology LIS Report Console */
/* Fixed height container (h-[270px]) prevents layout shift on tab changes     */
/* -------------------------------------------------------------------------- */
const sampleMedicines = [
  { id: "M1", name: "Augmentin 625 Duo", batch: "AUG-2841", expiry: "10/2027", mrp: 204.5, stock: 45, salt: "Amoxycillin + Clavulanic", nearExpiry: false },
  { id: "M2", name: "Pan-D Capsule", batch: "PND-9102", expiry: "04/2026", mrp: 168.0, stock: 12, salt: "Pantoprazole + Domperidone", nearExpiry: true },
  { id: "M3", name: "Azithral 500mg Strip", batch: "AZT-4401", expiry: "12/2027", mrp: 132.0, stock: 68, salt: "Azithromycin 500mg", nearExpiry: false },
];

const sampleLabTests = [
  { id: "T1", patient: "Manoj Tiwari (48y/M)", test: "Complete Blood Count (CBC)", status: "Verified", refDoctor: "Dr. K. K. Sharma", abnormal: false },
  { id: "T2", patient: "Sunita Devi (54y/F)", test: "HbA1c & Fasting Blood Sugar", status: "Critical High", refDoctor: "Dr. Alok Verma", abnormal: true },
  { id: "T3", patient: "Aarav Singh (14y/M)", test: "Lipid Profile & Liver Function", status: "In Testing", refDoctor: "Self / Walk-in", abnormal: false },
];

function PharmacyLabMockup() {
  const [activeTab, setActiveTab] = useState("pharmacy"); // pharmacy, lab, expiry, whatsapp
  const [cart, setCart] = useState([
    { ...sampleMedicines[0], qty: 2 },
    { ...sampleMedicines[2], qty: 1 },
  ]);
  const [showPrintToast, setShowPrintToast] = useState(false);
  const [showWhatsAppToast, setShowWhatsAppToast] = useState(false);

  const subTotal = cart.reduce((acc, item) => acc + item.mrp * item.qty, 0);

  const handlePrintBill = () => {
    setShowPrintToast(true);
    setTimeout(() => setShowPrintToast(false), 2400);
  };

  const handleSendReport = () => {
    setShowWhatsAppToast(true);
    setTimeout(() => setShowWhatsAppToast(false), 2400);
  };

  return (
    <div className="relative w-full">
      {/* Radiant ambient background glow */}
      <div className="absolute -top-12 -right-8 w-80 h-80 bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-[#FF3B00]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Pill Badges */}
      <div className="hidden sm:flex absolute -top-4 -left-3 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-emerald-500/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-[10px] font-mono font-bold text-emerald-400">⚡ FEFO Batch & Expiry Alerts Active</span>
      </div>

      <div className="hidden sm:flex absolute -bottom-4 -right-2 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-[#FF3B00]/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <FlaskConical size={12} className="text-emerald-400" />
        <span className="text-[10px] font-mono font-bold text-orange-300">✓ Pathologist Verified LIS Reports</span>
      </div>

      {/* Main Glassmorphic Console Window */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#141414]/98 via-[#0C0C0C]/98 to-[#060606] border border-white/[0.12] p-3.5 sm:p-5 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl space-y-3 overflow-hidden">
        {/* Subtle top edge emerald glow */}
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
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-[10px] shadow-sm shadow-emerald-500/40">
                <Pill size={13} />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-tight">Webflora Pharma & LIS</div>
                <div className="text-[9px] text-neutral-400 font-mono">Ashok Rajpath Hub • Active Counter #1</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Thermal POS Ready
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/30 text-[9px] font-mono">
              Schedule-H Logged
            </span>
          </div>
        </div>

        {/* Responsive Full-Width Segmented Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("pharmacy")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "pharmacy"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Pill size={12} />
            <span>Chemist POS</span>
          </button>
          <button
            onClick={() => setActiveTab("lab")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "lab"
                ? "bg-[#FF3B00] text-white shadow-md shadow-[#FF3B00]/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Microscope size={12} />
            <span>Pathology LIS</span>
          </button>
          <button
            onClick={() => setActiveTab("expiry")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "expiry"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <AlertTriangle size={12} />
            <span>Expiry Alerts</span>
          </button>
          <button
            onClick={() => setActiveTab("whatsapp")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "whatsapp"
                ? "bg-teal-600 text-white shadow-md shadow-teal-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Share2 size={12} />
            <span>WhatsApp Reports</span>
          </button>
        </div>

        {/* Compact 3-KPI Metrics Row (Concise labels that never break on mobile) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-left">
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Today Medicine Sales</div>
            <div className="text-xs sm:text-base font-black text-white font-mono mt-0.5">₹38,420</div>
            <div className="text-[8px] sm:text-[9px] text-emerald-400 font-mono font-semibold">184 GST Slips</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Lab Tests Completed</div>
            <div className="text-xs sm:text-base font-black text-orange-400 font-mono mt-0.5">58 Reports</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">Avg TAT: 2.5 hrs</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Near-Expiry Warning</div>
            <div className="text-xs sm:text-base font-black text-amber-400 font-mono mt-0.5">3 Batches</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">Return Pending</div>
          </div>
        </div>

        {/* Dynamic Interactive Display Panel with Rock-Solid Fixed Height */}
        <div className="h-[270px] relative overflow-hidden">
          <AnimatePresence mode="wait">
            {/* Tab 1: Chemist Medicine Billing */}
            {activeTab === "pharmacy" && (
              <motion.div
                key="pharmacy"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2"
              >
                <div className="flex-1 rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 px-3 py-1.5 bg-white/[0.04] border-b border-white/[0.08] text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-semibold items-center">
                    <span className="col-span-5 text-left">MEDICINE / BATCH</span>
                    <span className="col-span-3 text-left">EXPIRY</span>
                    <span className="col-span-2 text-center">QTY</span>
                    <span className="col-span-2 text-right">TOTAL</span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-white/5 overflow-y-auto flex-1">
                    {cart.map((m) => (
                      <div
                        key={m.id}
                        className="grid grid-cols-12 px-3 py-2 text-xs items-center hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="col-span-5 text-left pr-1">
                          <div className="text-white font-bold text-xs sm:text-[13px] leading-tight truncate">
                            {m.name}
                          </div>
                          <div className="text-[10px] text-neutral-400 font-mono">
                            Batch: {m.batch} • {m.salt}
                          </div>
                        </div>

                        <div className="col-span-3 text-left">
                          <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                            {m.expiry}
                          </span>
                        </div>

                        <div className="col-span-2 text-center text-white font-mono font-bold">
                          {m.qty}
                        </div>

                        <div className="col-span-2 text-right">
                          <div className="text-white font-mono font-bold text-xs sm:text-[13px]">
                            ₹{(m.mrp * m.qty).toFixed(1)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-neutral-300">Bill Total:</span>
                    <span className="text-sm font-mono font-black text-white">₹{subTotal.toFixed(1)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handlePrintBill}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] flex items-center gap-1 transition cursor-pointer"
                    >
                      <Printer size={11} />
                      <span>Print Thermal Bill</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Pathology Laboratory LIS Console */}
            {activeTab === "lab" && (
              <motion.div
                key="lab"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2 text-left"
              >
                <div className="flex-1 rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 px-3 py-1.5 bg-white/[0.04] border-b border-white/[0.08] text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-semibold items-center">
                    <span className="col-span-5 text-left">PATIENT / REF DOC</span>
                    <span className="col-span-4 text-left">TEST ORDERED</span>
                    <span className="col-span-3 text-center">STATUS</span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-white/5 overflow-y-auto flex-1">
                    {sampleLabTests.map((t) => (
                      <div
                        key={t.id}
                        className="grid grid-cols-12 px-3 py-2 text-xs items-center hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="col-span-5 text-left pr-1">
                          <div className="text-white font-bold text-xs sm:text-[13px] leading-tight truncate">
                            {t.patient}
                          </div>
                          <div className="text-[10px] text-neutral-400 font-mono">
                            Ref: {t.refDoctor}
                          </div>
                        </div>

                        <div className="col-span-4 text-left text-[11px] text-neutral-300 truncate">
                          {t.test}
                        </div>

                        <div className="col-span-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                              t.abnormal
                                ? "bg-red-500/20 text-red-300 border-red-500/30"
                                : "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                            }`}
                          >
                            {t.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Mandatory Pathologist Sign-Off before digital dispatch</span>
                  <span className="text-emerald-400 font-bold font-mono">NABL-Ready LIS</span>
                </div>
              </motion.div>
            )}

            {/* Tab 3: Expiry Tracking & FEFO Warnings */}
            {activeTab === "expiry" && (
              <motion.div
                key="expiry"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2 text-left"
              >
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                      <AlertTriangle size={15} />
                      <span>Batch Expiry Alert: Pan-D Capsule</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 text-[10px] font-mono font-bold">
                      Expires in 45 Days
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed font-light">
                    Batch <strong className="text-white">PND-9102</strong> (12 strips in stock) reaches expiry on 04/2026. The system prioritizes this batch for immediate sale (FEFO) and creates a 1-click supplier credit return debit note.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-1">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase">Supplier Return Debit Note</div>
                    <div className="text-white font-bold text-[11px]">Maa Tara Pharma Dist.</div>
                    <div className="text-[10px] text-emerald-400 font-mono">₹2,016 Refund Credit</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-1">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase">Estimated Loss Saved</div>
                    <div className="text-emerald-400 font-bold text-[11px]">100% Capital Recovery</div>
                    <div className="text-[10px] text-neutral-400 font-mono">Before Dump Window</div>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Automatic near-expiry alerts at 30, 60, and 90 days</span>
                  <span className="text-white font-mono font-bold">Zero Shelf Waste</span>
                </div>
              </motion.div>
            )}

            {/* Tab 4: WhatsApp Patient Reports & Refill Alerts */}
            {activeTab === "whatsapp" && (
              <motion.div
                key="whatsapp"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2 text-left"
              >
                <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div>
                      <div className="text-xs font-bold text-white">Encrypted Patient Report Dispatch</div>
                      <div className="text-[10px] text-neutral-400">Patient: Manoj Tiwari • CBC Test (Normal)</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">
                      Report Signed
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 space-y-1 text-xs">
                    <div className="text-[10px] font-mono text-emerald-400 font-semibold">Message Preview (Patient WhatsApp):</div>
                    <p className="text-neutral-300 text-[11px] leading-relaxed">
                      &quot;Dear Mr. Manoj Tiwari, your diagnostic test report from Webflora Pathology Patna is ready. Click below to view the verified PDF signed by Dr. Alok Kumar (MD Pathologist).&quot;
                    </p>
                  </div>
                </div>

                <div className="pt-0.5">
                  <button
                    onClick={handleSendReport}
                    className="w-full py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-teal-950/40"
                  >
                    <Send size={12} />
                    <span>Simulate Instant WhatsApp Report Dispatch</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Action Footer Strip */}
        <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-1.5 text-neutral-300">
            <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-medium">GST Ready • Barcode Scanner & Analyser Compatible</span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono text-orange-400 font-bold shrink-0">West Ramkrishna Nagar</span>
        </div>

        {/* Floating Confirmation Toasts */}
        <AnimatePresence>
          {showPrintToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-black px-3.5 py-1.5 rounded-xl shadow-xl font-semibold text-xs flex items-center gap-2 z-20 border border-neutral-300 whitespace-nowrap"
            >
              <Printer size={13} className="text-[#FF3B00]" />
              <span>Thermal GST Invoice dispatched to printer!</span>
            </motion.div>
          )}
          {showWhatsAppToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-3.5 py-1.5 rounded-xl shadow-xl font-semibold text-xs flex items-center gap-2 z-20 border border-emerald-400 whitespace-nowrap"
            >
              <Share2 size={13} />
              <span>Signed PDF lab report dispatched to patient WhatsApp!</span>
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
export default function PharmacyLabSoftwarePage() {
  // Consultation Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessType: "Retail Medical Store",
    countersOrBranches: "1 Counter",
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
          service: "Pharmacy and Lab Software in Patna",
          details: `Type: ${formData.businessType} | Counters: ${formData.countersOrBranches} | Notes: ${formData.notes}`,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit inquiry");

      setFormStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", phone: "", businessType: "Retail Medical Store", countersOrBranches: "1 Counter", notes: "", honeypot: "" });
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
                Pharmacy & Lab Software in Patna
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-amber-300 border border-white/10">
                ★ 4.9 Score (44+ Chemists & Labs)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black tracking-tight leading-[1.14] text-white">
              Pharmacy & Lab Software in Patna,{" "}
              <span className="text-[#FF3B00] inline-block">Bihar:</span>
              <span className="block text-sm sm:text-base lg:text-lg font-bold text-neutral-200 mt-1 font-sans">
                Medicine Billing, Expiry Tracking & Lab Reports in One System
              </span>
            </h1>

            <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-light max-w-xl">
              A busy medical store or pathology lab can&apos;t afford mistakes. A wrong batch, an expired strip or a mixed-up report causes real problems. <strong className="text-white font-medium">Webflora Technologies</strong> builds pharmacy and lab software in Patna that handles GST billing, batch and expiry tracking, stock alerts, patient records, test orders and digital reports. Counters move faster, stock stays accurate, and customers get their bills and reports on WhatsApp.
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
                href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20need%20a%20demo%20of%20your%20Pharmacy%20and%20Lab%20Software%20in%20Patna."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition shadow-lg shadow-emerald-950/40"
              >
                <Share2 size={15} />
                <span>WhatsApp Us</span>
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
                <span>FEFO Expiry Control</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>WhatsApp PDF Reports</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>Patna Local Support</span>
              </div>
            </div>
          </div>

          {/* Hero Simulator */}
          <div className="lg:col-span-6 w-full">
            <PharmacyLabMockup />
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
      {/* SECTION 3: WHAT IS PHARMACY & LAB SOFTWARE?                          */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Concept & Overview
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            What is Pharmacy and Lab Software?
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            Pharmacy software creates GST bills for medicines and tracks every strip by batch and expiry date, so stock, purchase, returns, and supplier payments stay accurate. Lab software (also called LIS, Laboratory Information System) registers patients, records test orders, enters results, creates formatted reports, and tracks payments. Together they replace registers, Excel, and handwritten slips with one searchable system.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 4: SIGNS YOU NEED THIS SOFTWARE                              */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/25">
            Operational Warning Signs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Signs You Need Pharmacy & Lab Software
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Manual slips and registers lead to expensive expired medicine dump and dangerous lab report clerical mistakes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left">
          {/* Medical Stores Column */}
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <Pill size={20} />
              <h3 className="text-base font-bold text-white uppercase tracking-wider">For Medical Stores & Chemists</h3>
            </div>
            <ul className="space-y-3 text-xs text-neutral-300">
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Expired Stock Found Too Late:</strong> Expired strips discovered only during physical cleaning, resulting in heavy non-returnable losses.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Slow Counter Queues:</strong> Searching medicine salts and writing manual bills creates queues, driving impatient patients to adjacent chemist shops.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Unseen Low Stock:</strong> Fast-moving essential antibiotics or chronic medicines run out of stock before staff notices.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Untracked Supplier Dues:</strong> Difficulty reconciling distributor schemes, free quantities (10+1), and purchase returns.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Exhausting Month-End GST:</strong> Spending days sorting through paper bills to compile sales and purchases for the accountant.</span>
              </li>
            </ul>
          </div>

          {/* Pathology Labs Column */}
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-[#FF3B00]">
              <Microscope size={20} />
              <h3 className="text-base font-bold text-white uppercase tracking-wider">For Pathology & Diagnostic Labs</h3>
            </div>
            <ul className="space-y-3 text-xs text-neutral-300">
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-red-400 shrink-0 mt-0.5" />
                <span><strong>Handwritten / Word Report Mistakes:</strong> Typing reports manually creates clerical typos in reference ranges or decimal values.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-red-400 shrink-0 mt-0.5" />
                <span><strong>Endless Patient Enquiries:</strong> Patients keep calling reception to ask whether their blood report is ready, congesting phone lines.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-red-400 shrink-0 mt-0.5" />
                <span><strong>Disorganized Referral Accounting:</strong> Tracking referring doctor cuts and diagnostic discounts on loose registers causes disputes.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-red-400 shrink-0 mt-0.5" />
                <span><strong>Lost Historical Reports:</strong> When a repeat patient asks for last year&apos;s lipid profile, finding the paper file is nearly impossible.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={15} className="text-red-400 shrink-0 mt-0.5" />
                <span><strong>Sample Tube Mix-Ups:</strong> Unbarcoded vials and manual labeling create serious risk of patient test sample confusion.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 5: PHARMACY SOFTWARE FEATURES                                */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Chemist & Retail POS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Pharmacy & Medical Store Software Features
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Tailored specifically for Indian drug licensing rules, GST billing, and stock integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {[
            {
              title: "GST Billing for Medicines",
              desc: "Fast keyboard-driven billing, brand and salt composition search, barcode scanner integration, and GST tax invoices with HSN codes.",
              icon: Receipt,
            },
            {
              title: "Batch, Expiry & MRP Tracking",
              desc: "Record batch numbers, expiry dates, and purchase rates on every item. Sell nearest-expiry batches first via FEFO logic.",
              icon: AlertTriangle,
            },
            {
              title: "Stock Management & Reorders",
              desc: "Live inventory balance, minimum stock level warnings, reorder suggestions, and multi-counter or multi-godown stock transfers.",
              icon: Layers,
            },
            {
              title: "Purchase & Supplier Schemes",
              desc: "Purchase bill entry with 10+1 free schemes, cash discounts, supplier ledger, payment due dates, and purchase returns.",
              icon: DollarSign,
            },
            {
              title: "Sales Returns & Expiry Debits",
              desc: "Handle customer returns easily and return expired or damaged medicines to pharma stockists with proper supplier debit notes.",
              icon: FileText,
            },
            {
              title: "Prescription & Doctor Records",
              desc: "Link medicine sales to patient names, consulting doctors, and medical registration numbers for repeat prescription refill history.",
              icon: Heart,
            },
            {
              title: "Controlled Schedule-H Register",
              desc: "Digital registers for Schedule-H and restricted prescription drugs, recording patient name, address, and doctor details as required by drug rules.",
              icon: ShieldCheck,
            },
            {
              title: "WhatsApp Refill & Due Alerts",
              desc: "Send digital tax invoices and automatic monthly chronic medicine refill reminders directly to patient WhatsApp numbers.",
              icon: Share2,
            },
            {
              title: "Pharma Reports & Tally Export",
              desc: "Daily counter sales, gross profit analysis, slow-moving items, supplier outstanding dues, and 1-click GSTR-1 Excel export.",
              icon: TrendingUp,
            },
          ].map((feat, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-emerald-500/40 transition-colors space-y-2 group"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <feat.icon size={18} />
              </div>
              <h3 className="text-base font-bold text-white">{feat.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 6: PATHOLOGY & DIAGNOSTIC LAB FEATURES                       */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
            LIS Diagnostic Engine
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Pathology & Diagnostic Lab Software Features
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Engineered for high accuracy, sample traceability, and rapid report turnaround in Bihar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {[
            {
              title: "Patient Registration & Billing",
              desc: "Quick patient entry, test package selection, referral doctor selection, discount management, and thermal or A4 receipt printing.",
              icon: Users,
            },
            {
              title: "Test Master & Reference Ranges",
              desc: "Pre-loaded database of pathology, biochemistry, and microbiology tests with age and gender-specific normal biological reference ranges.",
              icon: FlaskConical,
            },
            {
              title: "Barcode Sample Tube Tracking",
              desc: "Generate unique barcode sample IDs for vials and tubes during phlebotomy to prevent mix-ups during batch processing.",
              icon: QrCode,
            },
            {
              title: "Result Entry & Pathologist Sign-Off",
              desc: "Automatic highlighting of panic high/low values outside normal range, with a mandatory pathologist verification stage before release.",
              icon: CheckCircle2,
            },
            {
              title: "Custom Branded Letterhead Reports",
              desc: "Reports formatted with your lab's crest, layout, pathologist digital signatures, QR verification codes, and historical comparison graphs.",
              icon: FileText,
            },
            {
              title: "Instant WhatsApp & Email Reports",
              desc: "Automatically send 'Report Ready' alerts and encrypted PDF test reports directly to patients upon doctor sign-off.",
              icon: Share2,
            },
            {
              title: "Doctor Referral & Commission Tracker",
              desc: "Automated calculation of referring doctor business volume, percentage commissions, and monthly settlement statements.",
              icon: DollarSign,
            },
            {
              title: "Home Collection Management",
              desc: "Book home sample pickups, assign field phlebotomists, track sample transit status, and collect online UPI payments.",
              icon: MapPin,
            },
            {
              title: "Multi-Branch & Collection Centres",
              desc: "Centralize report verification while running independent sample collection desks across Patna, Hajipur, and Muzaffarpur.",
              icon: Building2,
            },
          ].map((feat, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-[#FF3B00]/40 transition-colors space-y-2 group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center group-hover:scale-105 transition-transform">
                <feat.icon size={18} />
              </div>
              <h3 className="text-base font-bold text-white">{feat.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 7: SHARED FEATURES                                           */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Platform Strengths
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Shared Capabilities for Both Chemist & Lab
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Security, audit accountability, and seamless software connectivity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <ShieldCheck size={16} />
            </div>
            <h3 className="text-sm font-bold text-white">Role-Based Access</h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Segregated logins for owner, pharmacist, lab technician, pathologist, and cashier to prevent unauthorized edits.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Clock size={16} />
            </div>
            <h3 className="text-sm font-bold text-white">Immutable Audit Logs</h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Every bill reprint, test value amendment, or medicine return records exact user timestamp and before/after values.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Smartphone size={16} />
            </div>
            <h3 className="text-sm font-bold text-white">Owner Mobile View</h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Check real-time counter collections, pending tests, and supplier dues from your phone from anywhere.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Database size={16} />
            </div>
            <h3 className="text-sm font-bold text-white">EHR & CRM Sync</h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Connects seamlessly with our Hospital EHR software, WhatsApp automation engine, and GST billing software.
            </p>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 8: SOFTWARE FOR DIFFERENT HEALTHCARE BUSINESSES IN PATNA     */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Target Healthcare Facilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Software for Different Healthcare Businesses in Patna
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Custom operational workflows configured for your clinical or commercial specialty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {[
            {
              title: "Retail Chemists & Medical Stores",
              desc: "Fast barcode checkout, salt search for generic alternatives, FEFO expiry tracking, and instant thermal receipts.",
              icon: Pill,
            },
            {
              title: "Wholesale Medicine Distributors",
              desc: "Party-wise rates, bulk scheme handling, credit limits, multi-godown stock management, and route delivery challans.",
              icon: Building2,
            },
            {
              title: "Hospital & Nursing Home Pharmacies",
              desc: "Billing linked directly to admitted IPD patients, nurse indent requests, and discharge medication summaries.",
              icon: Heart,
            },
            {
              title: "Clinics with In-House Dispensing",
              desc: "Unified single-screen system combining doctor consultation, e-prescription, and medicine counter billing.",
              icon: Briefcase,
            },
            {
              title: "Pathology Diagnostic Labs",
              desc: "Complete LIS for routine hematology, biochemistry, and serology with custom report layouts and doctor commission tracking.",
              icon: Microscope,
            },
            {
              title: "Diagnostic Centres & Collection Hubs",
              desc: "Centralized cloud reporting supporting multiple phlebotomy collection desks across Patna and Bihar districts.",
              icon: Layers,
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
      {/* SECTION 9: BEFORE AND AFTER                                          */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Operational Transformation
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Before and After Webflora Software
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            How automating your pharmacy counter or diagnostic lab transforms daily efficiency and accuracy.
          </p>
        </div>

        <div className="space-y-3 max-w-4xl mx-auto">
          {[
            {
              label: "Expiry Stock Management",
              before: "Expiry discovered only when manually walking shelves; high percentage of expired strips dumped at pure loss.",
              after: "System flags near-expiry batches 60 days early, sells them first via FEFO, and auto-generates supplier debit notes.",
            },
            {
              label: "Chemist Billing Speed",
              before: "Slow handwritten slips or clumsy Excel sheets; long patient queues and lost sales during evening rush.",
              after: "GST thermal invoice printed in under 1 second with instant barcode scan and generic salt suggestions.",
            },
            {
              label: "Stock & Inventory Accuracy",
              before: "Actual medicine count on shelves never matches what was purchased due to untracked free schemes and returns.",
              after: "Live batch-wise stock reduces on every counter sale and updates automatically on purchase entry.",
            },
            {
              label: "Lab Report Preparation",
              before: "Reports typed by hand in Word; high risk of clerical typos in reference ranges or decimal test figures.",
              after: "Results entered in structured fields with auto-flagged panic ranges and 1-click branded PDF generation.",
            },
            {
              label: "Patient Report Delivery",
              before: "Patients keep calling reception or standing in waiting areas asking if their test report is ready.",
              after: "Personalized WhatsApp message with encrypted PDF link sent to patient's mobile the moment doctor signs off.",
            },
            {
              label: "Doctor Referral Accounting",
              before: "Doctor commissions calculated manually at month-end from messy registers, leading to disputes.",
              after: "Automated doctor-wise business volume and commission settlement statements generated with 1 click.",
            },
          ].map((pair, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Before Card */}
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-left space-y-1">
                <div className="flex items-center gap-1.5 text-red-400 text-[11px] font-mono font-bold uppercase">
                  <X size={13} />
                  <span>Before (Manual / Registers): {pair.label}</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-light">{pair.before}</p>
              </div>

              {/* After Card */}
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-left space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-mono font-bold uppercase">
                  <Check size={13} />
                  <span>After (Webflora Software): {pair.label}</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-light">{pair.after}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 10: ACCURACY, COMPLIANCE & PATIENT DATA                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/20 via-black to-black border border-emerald-500/30 space-y-4 text-left">
          <div className="flex items-center gap-2 text-emerald-400">
            <Lock size={20} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">Clinical Integrity & Compliance</span>
          </div>
          <h2 className="text-2xl font-black text-white">
            Accuracy, Legal Compliance & Patient Data Safety
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            In healthcare software, accuracy and patient privacy are paramount. Webflora Technologies enforces strict compliance parameters:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Professional Clinical Responsibility</span>
              </div>
              <p className="text-neutral-400 text-[11px]">
                The software accurately computes figures, flags ranges, and manages logs, but your registered pharmacist and certified pathologist remain strictly responsible for dispensing and clinical validation.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Drugs & Cosmetics Act Alignment</span>
              </div>
              <p className="text-neutral-400 text-[11px]">
                Digital records maintain batch details, doctor registrations, and Schedule-H dispensing entries aligned with drug licensing authority audit standards.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Patient Data Protection (DPDP Act)</span>
              </div>
              <p className="text-neutral-400 text-[11px]">
                Patient diagnostic reports and phone numbers are encrypted with role-based access. Reports are delivered to WhatsApp only with registered patient consent.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Physical Prescription Validation</span>
              </div>
              <p className="text-neutral-400 text-[11px]">
                We do not support unauthorized online medicine dispensing. The system enforces licensed counter dispensing against physical valid prescriptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 11: LOCAL PATNA SOFTWARE DEVELOPMENT COMPANY                 */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto space-y-6 text-left">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Local Patna Engineering
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Pharmacy & Lab Software Development Company in Patna
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            Every medical store and pathology lab has its own commercial schemes, test panels, referral commission rules, and print preferences. <strong className="text-white font-medium">Webflora Technologies</strong> is a Patna-based software development company that sets up and customizes pharmacy and diagnostic lab software around your exact workflow—not a rigid generic national template.
          </p>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Our in-house technical team covers detailed requirement analysis, report-format design on your lab letterhead, thermal printer & barcode scanner driver configuration, data migration from Excel or Marg/Busy, hands-on on-site staff training, and dedicated ongoing technical support from our office at Mother Teresa Path, West Ramkrishna Nagar, Patna.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 12: CUSTOM SOFTWARE VS READY-MADE APPS                       */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Architecture Comparison
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Custom Software vs. Generic Ready-Made Apps
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Why Patna chemist shops and diagnostic centres choose a tailored solution over rigid off-the-shelf software.
          </p>
        </div>

        <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0A0A]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                <th className="py-3 px-4 w-1/4">Aspect / Feature</th>
                <th className="py-3 px-4 w-5/12 text-emerald-400 font-bold">Webflora Pharmacy & Lab Software</th>
                <th className="py-3 px-4 w-1/3 text-neutral-400">Generic Ready-Made Apps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                {
                  aspect: "Cost Model",
                  webflora: "Transparent one-time license or affordable annual setup; zero per-bill surcharges.",
                  readymade: "Recurring monthly subscriptions that increase as your patient or bill count grows.",
                },
                {
                  aspect: "Report & Invoice Format",
                  webflora: "Exact custom layout with your lab letterhead, crest, pathologist signatures, and ranges.",
                  readymade: "Rigid standard templates with limited layout modification.",
                },
                {
                  aspect: "Scheme & Workflow Fit",
                  webflora: "Tailored to your specific supplier trade schemes (10+1), doctor referral splits, and salt logic.",
                  readymade: "Fixed generic workflows that force your staff to adjust their business habits.",
                },
                {
                  aspect: "Device & Analyser Sync",
                  webflora: "Direct integration with thermal printers, barcode scanners, and verified pathology analysers.",
                  readymade: "Restricted to vendor-specified hardware; limited machine interfacing.",
                },
                {
                  aspect: "Data Sovereignty",
                  webflora: "You control your patient records and financial data; local or dedicated cloud storage.",
                  readymade: "Locked into third-party multi-tenant servers with difficult export rights.",
                },
                {
                  aspect: "Local Patna Support",
                  webflora: "Direct phone, WhatsApp, and on-site engineering visits in Patna from our local team.",
                  readymade: "Impersonal online ticketing queues or distant call centers.",
                },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4 font-medium text-white">{row.aspect}</td>
                  <td className="py-3.5 px-4 text-neutral-200">
                    <span className="flex items-start gap-1.5">
                      <Check size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{row.webflora}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-neutral-400">
                    <span className="flex items-start gap-1.5">
                      <X size={14} className="text-red-400 shrink-0 mt-0.5" />
                      <span>{row.readymade}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 13: AREAS WE SERVE IN PATNA & BIHAR                          */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Local Coverage
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Areas We Serve Across Patna & Bihar
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Our engineers provide direct on-site setup, staff training, and fast support across every medical hub.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] max-w-4xl mx-auto space-y-4 text-left">
          <div className="flex items-center gap-2 text-emerald-400">
            <MapPin size={18} />
            <h3 className="text-sm font-bold uppercase tracking-wider">Patna Medical & Commercial Hubs</h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              "Ashok Rajpath (PMCH Chemist Hub)",
              "Kankarbagh (Doctor & Diagnostic Hub)",
              "Boring Road",
              "Bailey Road",
              "Raja Bazar (IGIMS Area)",
              "Patliputra Colony",
              "Saketpuri",
              "Danapur & Saguna More",
              "Rajendra Nagar",
              "Gandhi Maidan Medical District",
              "West Ramkrishna Nagar",
              "Anisabad",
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
            <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">Across Greater Bihar</h4>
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
                "Fatuha",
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
            We actively work with independent retail chemist counters, multi-counter pharma stockists, hospital pharmacies, standalone pathology labs, and diagnostic collection chains throughout Bihar.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 14: HOW WE SET UP YOUR SOFTWARE                              */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Implementation Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            How We Set Up Your Pharmacy & Lab Software
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            A proven 6-step implementation designed to go live smoothly without stopping your billing counter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            {
              step: "01",
              title: "Requirement Audit",
              desc: "We note your medicine inventory, supplier scheme structures, test panels, referral commission rules, and hardware devices.",
            },
            {
              step: "02",
              title: "Configuration & Demo",
              desc: "We configure GST tax slabs or lab letterhead layouts, demonstrating a live test entry with your own items.",
            },
            {
              step: "03",
              title: "Data & Master Import",
              desc: "We safely import your medicine master, salt compositions, suppliers, patient records, and opening stock from Excel, Marg, or Busy.",
            },
            {
              step: "04",
              title: "Hardware & Device Setup",
              desc: "We configure your thermal slip printers, barcode label printers, 2D barcode scanners, and supported lab analysers.",
            },
            {
              step: "05",
              title: "On-Site Staff Training",
              desc: "We train cashiers, lab technicians, and pathologists on-site in Patna or online until every operator is fast and confident.",
            },
            {
              step: "06",
              title: "Go-Live & Local Support",
              desc: "We supervise go-live and provide continuous direct phone, WhatsApp, and on-site support from our Patna office.",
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
      {/* SECTION 15: TRANSPARENT PRICING & WORKED EXAMPLES                    */}
      {/* -------------------------------------------------------------------- */}
      <section id="pricing" className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
            Transparent Pricing
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Pharmacy & Lab Software Price in Patna
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Clear, honest pricing based on counters, lab volume, and branches. Zero hidden per-bill transaction charges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pharmacyPricingConfig.plans.map((plan) => (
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

        {/* Worked Cost Examples */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto text-left">
          {pharmacyPricingConfig.workedExamples.map((ex, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
                <DollarSign size={14} />
                <span>Cost Example: {ex.type}</span>
              </div>
              <div className="text-sm font-bold text-white">{ex.setup}</div>
              <div className="text-base font-black text-emerald-400 font-mono">{ex.cost}</div>
              <p className="text-xs text-neutral-300 leading-relaxed font-light">{ex.includes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 16: CASE STUDY                                               */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121212] via-[#0D0D0D] to-[#070707] border border-white/10 text-left space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Microscope size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-400 uppercase">Case Study • Kankarbagh, Patna</span>
                <h3 className="text-base font-bold text-white">LifeCare Diagnostic & Clinical Lab</h3>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20">
              Report Turnaround Cut by 65%
            </span>
          </div>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            Before implementing Webflora Pathology LIS, the laboratory typed patient test reports in Word files. Frequent typos in normal reference ranges and missing doctor signatures caused patient confusion and delays. Patients repeatedly visited the lab in person just to ask if their blood test was ready.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Report Delivery Speed</div>
              <div className="text-lg font-black text-emerald-400 font-mono">Instant WhatsApp</div>
              <div className="text-[10px] text-neutral-500">Auto-sent on pathologist verification</div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Reception Walk-In Queries</div>
              <div className="text-lg font-black text-white font-mono">-72% Reduction</div>
              <div className="text-[10px] text-neutral-500">Patients receive PDF on phone</div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Doctor Referral Tracking</div>
              <div className="text-lg font-black text-orange-400 font-mono">100% Accurate</div>
              <div className="text-[10px] text-neutral-500">Zero disputes on month-end payouts</div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 17: WHY CHOOSE WEBFLORA                                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Why Webflora
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Why Bihar Chemists & Labs Choose Webflora
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Local accountability, healthcare compliance, and transparent software ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {[
            {
              title: "Patna-Based Engineering Team",
              desc: "Headquartered at Mother Teresa Path, West Ramkrishna Nagar. When you need device setup or staff training, our team visits in person.",
              icon: MapPin,
            },
            {
              title: "Built for Indian Drug Rules & GST",
              desc: "Batch expiry management, Schedule-H prescription registers, and B2B GST tax invoices with 1-click Tally Prime XML export.",
              icon: ShieldCheck,
            },
            {
              title: "Your Custom Report Formats",
              desc: "Reports configured with your exact lab letterhead, logos, pathologist digital signatures, reference ranges, and interpretation notes.",
              icon: FileText,
            },
            {
              title: "Start Small and Expand",
              desc: "Begin with a single billing counter or lab reception, then expand to multi-counter networks, collection centres, and hospital EHR modules.",
              icon: Layers,
            },
            {
              title: "Clear Pricing with No Per-Bill Tax",
              desc: "Unlike aggregators that penalize your growth with recurring per-invoice or per-report surcharges, we offer predictable license plans.",
              icon: DollarSign,
            },
            {
              title: "200+ Projects Delivered",
              desc: "Proven track record delivering mission-critical healthcare, billing, and enterprise systems across Bihar and pan-India.",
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
      <RelatedSoftwareSection currentSlug="/pharmacy-and-lab-software-in-patna" />

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 18: FREQUENTLY ASKED QUESTIONS (16 ACCORDION FAQS)           */}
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
            Everything you need to know about pharmacy billing and pathology lab software in Patna, Bihar.
          </p>
        </div>

        <div className="space-y-3">
          {pharmacyFaqData.map((faq, index) => (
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
      {/* SECTION 19: LEAD INQUIRY & DEMO BOOKING FORM                         */}
      {/* -------------------------------------------------------------------- */}
      <section id="demo-form" className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/[0.08]">
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-[#141414] to-[#0A0A0A] border border-white/10 shadow-2xl space-y-6 text-left">
          <div className="text-center space-y-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
              Personalized Walkthrough
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Book a Free Pharmacy & Lab Demo
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto">
              See how medicine batch billing, expiry alerts, and pathology WhatsApp reports work with your actual store medicines or diagnostic test panels.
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
                <label className="text-xs font-mono text-neutral-300 uppercase">Your Name & Designation</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pharmacist Ankit Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">Phone / WhatsApp Number</label>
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
                <label className="text-xs font-mono text-neutral-300 uppercase">Healthcare Business Type</label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition"
                >
                  <option value="Retail Medical Store">Retail Medical Store / Chemist</option>
                  <option value="Wholesale Pharma Distributor">Wholesale Pharma Distributor</option>
                  <option value="Pathology Laboratory">Pathology Diagnostic Lab</option>
                  <option value="Diagnostic Centre & Collection">Diagnostic Centre with Collection Desks</option>
                  <option value="Hospital In-House Pharmacy">Hospital / Nursing Home Pharmacy</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">Counters / Branches</label>
                <select
                  value={formData.countersOrBranches}
                  onChange={(e) => setFormData({ ...formData, countersOrBranches: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition"
                >
                  <option value="1 Counter / Standalone">1 Counter / Standalone Lab</option>
                  <option value="2 - 3 Counters">2 - 3 Counters</option>
                  <option value="4+ Counters / Multi-Branch">4+ Counters / Multi-Branch Collection</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300 uppercase">Specific Requirements (Optional)</label>
              <textarea
                rows={3}
                placeholder="e.g. Need thermal GST billing with batch expiry alerts and WhatsApp lab reports..."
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
                ✓ Thank you! Our Patna healthcare software engineer will contact you within 2 hours to arrange your live demo.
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
                  <span>Schedule Free On-Site / Remote Demo</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 20: FINAL CTA BANNER                                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Bill Faster. Never Miss an Expiry. Deliver Accurate Reports.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-light">
            Empower your chemist shop or diagnostic lab in Patna with software built for speed, compliance, and patient trust.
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
              href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20need%20a%20demo%20of%20your%20Pharmacy%20and%20Lab%20Software%20in%20Patna."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition shadow-lg shadow-emerald-950/40"
            >
              <Share2 size={15} />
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
          href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20need%20a%20demo%20of%20your%20Pharmacy%20and%20Lab%20Software%20in%20Patna."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Share2 size={13} />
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
