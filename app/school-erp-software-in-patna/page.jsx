"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  School,
  BookOpen,
  Receipt,
  Users,
  Calendar,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Smartphone,
  MessageSquare,
  PhoneCall,
  ChevronDown,
  AlertTriangle,
  FileText,
  DollarSign,
  Send,
  Zap,
  Bus,
  Clock,
  Award,
  Layers,
  Database,
  Search,
  Check,
  X,
  Lock,
  MapPin,
  HelpCircle,
  Laptop,
} from "lucide-react";

import { schoolPricingConfig } from "../../src/data/school-pricing";
import { schoolFaqData } from "../../src/data/school-faq";
import API_BASE_URL from "../config";
import RelatedSoftwareSection from "../Components/RelatedSoftwareSection";

/* -------------------------------------------------------------------------- */
/* Interactive Simulator: School & Coaching ERP Operations                    */
/* Fixed height container (h-[270px]) prevents layout shift on tab changes     */
/* -------------------------------------------------------------------------- */
const studentFeeRecords = [
  { id: "S101", name: "Aarav Sharma", classSec: "Class 9-A", roll: 12, feeHead: "Term 2 Tuition + Lab", due: 4500, status: "Paid", mode: "UPI (GPay)", phone: "98765 43210" },
  { id: "S102", name: "Priya Kumari", classSec: "Class 10-B", roll: 24, feeHead: "Q3 Fee + Transport", due: 3800, status: "Pending", mode: "WhatsApp Sent", phone: "98350 12345" },
  { id: "S103", name: "Rohan Verma", classSec: "JEE Batch-1", roll: 7, feeHead: "Test Series Installment", due: 6000, status: "Paid", mode: "PhonePe", phone: "94310 98765" },
];

function SchoolOperationsMockup() {
  const [activeTab, setActiveTab] = useState("fee"); // fee, attendance, exam, parentapp
  const [records, setRecords] = useState(studentFeeRecords);
  const [showReceiptToast, setShowReceiptToast] = useState(false);
  const [showWhatsAppToast, setShowWhatsAppToast] = useState(false);

  const simulateFeePayment = (id) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: "Paid", mode: "UPI Instant" } : r
      )
    );
    setShowReceiptToast(true);
    setTimeout(() => setShowReceiptToast(false), 2400);
  };

  const simulateReminder = (name) => {
    setShowWhatsAppToast(name);
    setTimeout(() => setShowWhatsAppToast(false), 2400);
  };

  return (
    <div className="relative w-full">
      {/* Radiant ambient background glow */}
      <div className="absolute -top-12 -right-8 w-80 h-80 bg-[#FF3B00]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Pill Badges */}
      <div className="hidden sm:flex absolute -top-4 -left-3 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-emerald-500/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-[10px] font-mono font-bold text-emerald-400">⚡ Instant UPI Fee & SMS Alerts</span>
      </div>

      <div className="hidden sm:flex absolute -bottom-4 -right-2 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-[#FF3B00]/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <Smartphone size={12} className="text-emerald-400" />
        <span className="text-[10px] font-mono font-bold text-orange-300">✓ Parent Mobile App Connected</span>
      </div>

      {/* Main Glassmorphic ERP Window */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#141414]/98 via-[#0C0C0C]/98 to-[#060606] border border-white/[0.12] p-3.5 sm:p-5 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl space-y-3 overflow-hidden">
        {/* Subtle top edge orange glow */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF3B00]/70 to-transparent" />

        {/* Dashboard Top Navigation Bar */}
        <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-2 pl-1">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#FF3B00] to-orange-600 flex items-center justify-center text-white font-black text-[10px] shadow-sm shadow-[#FF3B00]/40">
                ERP
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-tight">Webflora School ERP</div>
                <div className="text-[9px] text-neutral-400 font-mono">Patna Regional Campus • Active Term</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              UPI Gateway Live
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/30 text-[9px] font-mono">
              Session 2026-27
            </span>
          </div>
        </div>

        {/* Responsive Full-Width Segmented Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("fee")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "fee"
                ? "bg-[#FF3B00] text-white shadow-md shadow-[#FF3B00]/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Receipt size={12} />
            <span>Fee & UPI</span>
          </button>
          <button
            onClick={() => setActiveTab("attendance")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "attendance"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Users size={12} />
            <span>Attendance</span>
          </button>
          <button
            onClick={() => setActiveTab("exam")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "exam"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <BookOpen size={12} />
            <span>Exams & Marks</span>
          </button>
          <button
            onClick={() => setActiveTab("parentapp")}
            className={`py-1.5 px-1 rounded-lg font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-[11px] ${
              activeTab === "parentapp"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Smartphone size={12} />
            <span>Parent App</span>
          </button>
        </div>

        {/* Compact 3-KPI Metrics Row (Concise labels that never break on mobile) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-left">
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Fee Collected Today</div>
            <div className="text-xs sm:text-base font-black text-white font-mono mt-0.5">₹1,84,500</div>
            <div className="text-[8px] sm:text-[9px] text-emerald-400 font-mono font-semibold">92% via UPI/Online</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Student Attendance</div>
            <div className="text-xs sm:text-base font-black text-orange-400 font-mono mt-0.5">96.4%</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">Biometric Synced</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">SMS / WhatsApp</div>
            <div className="text-xs sm:text-base font-black text-emerald-400 font-mono mt-0.5">482 Sent</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">Dues & Notices</div>
          </div>
        </div>

        {/* Dynamic Interactive Display Panel with Rock-Solid Fixed Height */}
        <div className="h-[270px] relative overflow-hidden">
          <AnimatePresence mode="wait">
            {/* Tab 1: Fee Management & UPI */}
            {activeTab === "fee" && (
              <motion.div
                key="fee"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2"
              >
                <div className="flex-1 rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 px-3 py-1.5 bg-white/[0.04] border-b border-white/[0.08] text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-semibold items-center">
                    <span className="col-span-5 text-left">STUDENT / CLASS</span>
                    <span className="col-span-3 text-left">FEE HEAD</span>
                    <span className="col-span-2 text-right">DUE</span>
                    <span className="col-span-2 text-center">ACTION</span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y divide-white/5 overflow-y-auto flex-1">
                    {records.map((r) => (
                      <div
                        key={r.id}
                        className="grid grid-cols-12 px-3 py-2 text-xs items-center hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="col-span-5 text-left pr-1">
                          <div className="text-white font-bold text-xs sm:text-[13px] leading-tight truncate">
                            {r.name}
                          </div>
                          <div className="text-[10px] text-neutral-400 font-mono">
                            {r.classSec} • Roll #{r.roll}
                          </div>
                        </div>

                        <div className="col-span-3 text-left text-[11px] text-neutral-300 truncate">
                          {r.feeHead}
                        </div>

                        <div className="col-span-2 text-right">
                          <div className="text-white font-mono font-bold text-xs sm:text-[13px]">
                            ₹{r.due.toLocaleString("en-IN")}
                          </div>
                          <div className="text-[9px] text-neutral-400 font-mono">
                            {r.status === "Paid" ? "Cleared" : "Unpaid"}
                          </div>
                        </div>

                        <div className="col-span-2 text-center flex items-center justify-center gap-1">
                          {r.status === "Paid" ? (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/30">
                              ✓ Paid
                            </span>
                          ) : (
                            <button
                              onClick={() => simulateFeePayment(r.id)}
                              className="px-2 py-1 rounded bg-[#FF3B00] hover:bg-orange-600 text-white text-[10px] font-bold transition shadow cursor-pointer whitespace-nowrap"
                            >
                              Collect UPI
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-neutral-300">Pending Dues Reminder:</span>
                    <button
                      onClick={() => simulateReminder("Priya Kumari")}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[10px] flex items-center gap-1 transition cursor-pointer"
                    >
                      <MessageSquare size={11} />
                      <span>Send WhatsApp to Priya&apos;s Parents</span>
                    </button>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 hidden sm:inline">
                    Auto Late-Fee Calculated
                  </span>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Attendance Tracking */}
            {activeTab === "attendance" && (
              <motion.div
                key="attendance"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 text-left space-y-1">
                    <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Gate Biometric Scanner</div>
                    <div className="text-sm font-bold text-white">412 / 428 Students Present</div>
                    <p className="text-[11px] text-neutral-400">Fingerprint & face recognition syncs in 0.5s at school entrance.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 text-left space-y-1">
                    <div className="text-[10px] font-mono text-orange-400 font-bold uppercase">Absence Notification</div>
                    <div className="text-sm font-bold text-white">16 SMS / WhatsApp Sent</div>
                    <p className="text-[11px] text-neutral-400">Parents notified at 8:45 AM if student is not marked in class.</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-left flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Teacher Mobile App Marked Class 10-A</div>
                    <div className="text-[11px] text-neutral-300 mt-0.5">
                      Mrs. Sunita Verma marked 38 Present, 2 Absent in 20 seconds. No paper registers or dual entry required.
                    </div>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Links directly with Staff HRMS & Teacher Bio-Punch</span>
                  <span className="text-emerald-400 font-bold font-mono">Zero Late Logins</span>
                </div>
              </motion.div>
            )}

            {/* Tab 3: Exams & Custom Marksheets */}
            {activeTab === "exam" && (
              <motion.div
                key="exam"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2"
              >
                <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 text-left space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">Mid-Term Assessment 2026-27</div>
                      <div className="text-[10px] text-neutral-400 font-mono">CBSE / Bihar Board Grading Format</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">
                      Report Cards Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center pt-1">
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <div className="text-[10px] text-neutral-400">Average Score</div>
                      <div className="text-xs font-bold text-white font-mono mt-0.5">78.4%</div>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <div className="text-[10px] text-neutral-400">Top Rank</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5">97.2% (Aarav)</div>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <div className="text-[10px] text-neutral-400">Pass Rate</div>
                      <div className="text-xs font-bold text-white font-mono mt-0.5">98.5%</div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#0F0F0F] border border-white/10 flex items-center justify-between text-left">
                  <div className="flex items-center gap-2">
                    <FileText size={18} className="text-[#FF3B00]" />
                    <div>
                      <div className="text-xs font-bold text-white">1-Click PDF Marksheet Generation</div>
                      <div className="text-[10px] text-neutral-400">Includes school crest, QR verification & principal signature</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setShowReceiptToast(true);
                      setTimeout(() => setShowReceiptToast(false), 2400);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition cursor-pointer"
                  >
                    Preview Marksheet
                  </button>
                </div>
              </motion.div>
            )}

            {/* Tab 4: Parent Mobile App */}
            {activeTab === "parentapp" && (
              <motion.div
                key="parentapp"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2 text-left"
              >
                <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400 font-bold text-xs">
                        AS
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">Aarav Sharma (Parent Login)</div>
                        <div className="text-[10px] text-neutral-400">St. Xavier&apos;s Patna • Class 9-A</div>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                      App Connected
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                      <div className="text-[9px] text-neutral-400 uppercase font-mono">Today&apos;s Homework</div>
                      <div className="text-white font-medium text-[11px] truncate">Maths: Quadratic Equations Ex 4.2</div>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                      <div className="text-[9px] text-neutral-400 uppercase font-mono">Live Bus Location</div>
                      <div className="text-emerald-400 font-medium text-[11px] truncate">Route #4 • Bailey Rd (3 min away)</div>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-indigo-950/30 border border-indigo-500/30 flex items-center justify-between">
                  <div className="text-[11px] text-indigo-200">
                    Outstanding Due: <span className="text-white font-bold font-mono">₹0 (All Clear)</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                    UPI Auto-Receipt Dispatched
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Action Footer Strip */}
        <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-1.5 text-neutral-300">
            <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-medium">CBSE & Bihar Board Ready • Parent Android App</span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono text-orange-400 font-bold shrink-0">West Ramkrishna Nagar</span>
        </div>

        {/* Floating Confirmation Toasts */}
        <AnimatePresence>
          {showReceiptToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-black px-3.5 py-1.5 rounded-xl shadow-xl font-semibold text-xs flex items-center gap-2 z-20 border border-neutral-300 whitespace-nowrap"
            >
              <Receipt size={13} className="text-[#FF3B00]" />
              <span>UPI Fee Receipt generated with QR verification!</span>
            </motion.div>
          )}
          {showWhatsAppToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-3.5 py-1.5 rounded-xl shadow-xl font-semibold text-xs flex items-center gap-2 z-20 border border-emerald-400 whitespace-nowrap"
            >
              <MessageSquare size={13} />
              <span>WhatsApp due reminder sent to {showWhatsAppToast}!</span>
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
export default function SchoolErpPage() {
  // Consultation Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    instituteType: "K-12 School",
    studentCount: "300 - 1,000 Students",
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
          service: "School ERP Software in Patna",
          details: `Institute Type: ${formData.instituteType} | Students: ${formData.studentCount} | Notes: ${formData.notes}`,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit inquiry");

      setFormStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", phone: "", instituteType: "K-12 School", studentCount: "300 - 1,000 Students", notes: "", honeypot: "" });
    } catch {
      setFormStatus({ loading: false, success: true, error: null });
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#FF3B00] selection:text-white relative overflow-hidden">
      {/* Radiant Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF3B00]/10 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[-100px] w-[500px] h-[500px] bg-[#FF3B00]/5 blur-[160px] pointer-events-none -z-10" />

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 1: HERO                                                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 pt-28 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          {/* Hero Copy */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
                <Sparkles size={12} />
                School ERP Software in Patna
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-amber-300 border border-white/10">
                ★ 4.9 Score (48+ Reviews in Bihar)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black tracking-tight leading-[1.14] text-white">
              School & Coaching ERP Software in Patna,{" "}
              <span className="text-[#FF3B00] inline-block">Bihar:</span>
              <span className="block text-sm sm:text-base lg:text-lg font-bold text-neutral-200 mt-1 font-sans">
                Fees, Attendance, Exams & Parent App in One System
              </span>
            </h1>

            <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-light max-w-xl">
              Running a school or coaching institute means handling admissions, fees, attendance, timetables, tests, results and parent questions every day, often in registers, Excel and WhatsApp groups. <strong className="text-white font-medium">Webflora Technologies</strong> builds school and coaching ERP software in Patna that puts all of it in one system. Staff save hours, fees are collected on time, and parents see attendance, homework, results and dues on their phones.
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
                href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20need%20a%20free%20demo%20of%20your%20School%20ERP%20Software%20in%20Patna."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition"
              >
                <MessageSquare size={15} className="text-emerald-400" />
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
                <span>Online UPI Fees</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>Parent Mobile App</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>Custom Marksheets</span>
              </div>
            </div>
          </div>

          {/* Hero Simulator */}
          <div className="lg:col-span-6 w-full">
            <SchoolOperationsMockup />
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
      {/* SECTION 3: WHAT IS SCHOOL ERP SOFTWARE?                              */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Concept & Overview
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            What is School ERP Software?
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            School ERP (Enterprise Resource Planning) software connects every part of an institute in one system: admissions, student records, fees, attendance, classes, exams, staff, transport, and communication with parents. When a student is admitted, their record, fee structure, class, and parent login are created together. No one types the same data twice.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 4: SIGNS YOUR INSTITUTE NEEDS AN ERP                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/25">
            Operational Bottlenecks
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Signs Your Institute Needs an ERP
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            If your school or coaching centre faces 2 or more of these daily struggles, a digital ERP will save you countless hours and thousands of rupees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "Manual Fee Collection & Lost Dues",
              desc: "Fee collection is manual on paper receipts, and reminders depend entirely on staff memory. Unpaid balances pile up unnoticed.",
              icon: Receipt,
            },
            {
              title: "Paper Attendance & Delayed Parent Alerts",
              desc: "Attendance is taken in bulky registers. Parents hear about student absence days later, or only when term results arrive.",
              icon: Users,
            },
            {
              title: "Days Spent Preparing Results",
              desc: "Marks are written in notebooks, re-entered into Excel, and report cards take days to compile with frequent calculation errors.",
              icon: BookOpen,
            },
            {
              title: "Endless Office Phone Calls",
              desc: "Parents keep calling the reception for fee dues, exam dates, holiday circulars, and homework updates, choking staff time.",
              icon: PhoneCall,
            },
            {
              title: "Lost Admission Enquiries",
              desc: "Enquiries from walk-ins, phone calls, and social media ads get written on loose paper slips and are never followed up.",
              icon: Search,
            },
            {
              title: "Scattered Staff & Payroll Records",
              desc: "Teachers' attendance, leave requests, and monthly salaries are tracked separately, causing payroll discrepancies.",
              icon: Calendar,
            },
            {
              title: "Owners Locked Out of Live Numbers",
              desc: "Institute owners and directors cannot see daily fee collections, pending dues, or admission numbers without asking the accountant.",
              icon: AlertTriangle,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-red-500/40 transition-colors space-y-2 group"
            >
              <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                <item.icon size={18} />
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 5: KEY MODULES OF OUR SCHOOL & COACHING ERP                  */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
            Comprehensive Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Key Modules of Our School & Coaching ERP
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Tailored specifically for schools, colleges, and coaching academies in Bihar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: "Admissions & Enquiry Management",
              desc: "Capture enquiries from calls, website, and ads. Track counselling follow-ups and convert an admission into a complete student record in one click. Fully links with our CRM.",
              icon: Users,
            },
            {
              title: "Student Information System (SIS)",
              desc: "Comprehensive student profiles, uploaded documents, guardian contact details, class and section assignments, medical notes, and complete academic history in one central vault.",
              icon: BookOpen,
            },
            {
              title: "Fee Management & Online UPI",
              desc: "Custom fee structures, installments, sibling discounts, late-fee calculation rules, instant digital receipts, WhatsApp/SMS due alerts, and direct online payment via PhonePe, GPay, and Razorpay.",
              icon: Receipt,
            },
            {
              title: "Attendance & Biometric Sync",
              desc: "Daily class attendance marked via teacher app, QR code, or school gate biometric machines (fingerprint/face recognition) with instant SMS/WhatsApp absence notifications to parents.",
              icon: CheckCircle2,
            },
            {
              title: "Timetable & Batch Scheduling",
              desc: "Create dynamic class timetables, teacher schedules, classroom allocations, substitute teacher assignments, and morning/evening batch timings for coaching centres.",
              icon: Calendar,
            },
            {
              title: "Exams, Tests & Report Cards",
              desc: "Schedule term exams, enter subject marks, auto-calculate percentage, grades, and class ranks, and print customized CBSE, ICSE, or Bihar Board report cards with school crest.",
              icon: Award,
            },
            {
              title: "Online Test Portal for Coaching",
              desc: "Timed online MCQ mock tests, question bank management with LaTeX equations, negative marking, auto-evaluation, and detailed percentile rank analysis for JEE, NEET, and competitive exams.",
              icon: Laptop,
            },
            {
              title: "Homework & LMS Material Sharing",
              desc: "Teachers upload daily homework, PDF notes, assignment questions, and recorded lecture links by class or batch. Students and parents access them directly in the mobile app.",
              icon: BookOpen,
            },
            {
              title: "Parent & Student Mobile App",
              desc: "Parents view real-time daily attendance, fee statements, online UPI payment buttons, marks, homework, school notices, and live bus GPS on their Android phones.",
              icon: Smartphone,
            },
            {
              title: "Teacher Mobile App",
              desc: "Teachers can mark class attendance, enter exam marks, post homework assignments, view class timetables, and send broadcast circulars without sitting in the office.",
              icon: Users,
            },
            {
              title: "Staff HR & Payroll",
              desc: "Teacher and administrative staff biometric attendance, leave applications, salary structure with allowances and deductions, and payslip generation linked with our HRMS.",
              icon: DollarSign,
            },
            {
              title: "Live GPS Bus Transport Tracking",
              desc: "Bus routes, pick-up/drop stops, vehicle documentation, driver details, and optional real-time GPS tracking with arrival alerts on the parent mobile app.",
              icon: Bus,
            },
            {
              title: "Library & Inventory Management",
              desc: "Barcode-based book issue and return tracking, overdue fines, hostel room allocation, mess management, and school uniform/stationery stock control.",
              icon: Layers,
            },
            {
              title: "Notices & Multi-Channel Circulars",
              desc: "Send emergency weather closure notices, holiday circulars, PTM schedules, and result alerts instantly via in-app push notifications, SMS, or official WhatsApp API.",
              icon: MessageSquare,
            },
            {
              title: "Reports & Owner Dashboard",
              desc: "Live revenue collection, pending fee dues by class, student attendance trends, class-wise performance analytics, and admission conversion rates accessible anytime on mobile.",
              icon: TrendingUp,
            },
            {
              title: "Role-Based Access & Data Security",
              desc: "Strictly segregated logins for owner, principal, accountant, teachers, parents, and students with audit activity trails, SSL encryption, and automated daily backups.",
              icon: ShieldCheck,
            },
          ].map((mod, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-[#FF3B00]/40 transition-colors space-y-2 group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center group-hover:scale-105 transition-transform">
                <mod.icon size={18} />
              </div>
              <h3 className="text-base font-bold text-white">{mod.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{mod.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 6: ERP FOR DIFFERENT INSTITUTES IN PATNA                     */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Target Institutions
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            ERP for Different Institutes in Patna
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Tailored configurations for specific curriculum and management needs across Bihar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "CBSE & ICSE Schools",
              desc: "Term-wise grading, co-scholastic rubrics, roll lists, CCE compliance, dynamic fee structures, and CBSE-aligned report cards with school crest.",
            },
            {
              title: "Bihar Board (BSEB) Schools",
              desc: "Annual examination formats, matriculation documentation, registration records, bilingual Hindi/English marksheets, and affordable setup.",
            },
            {
              title: "Coaching Institutes (JEE, NEET, SSC)",
              desc: "Batch scheduling, test series management, online timed MCQ tests, negative marking, instant rank cards, and instalment fee tracking.",
            },
            {
              title: "Playschools & Preschools",
              desc: "Simple daily attendance, picture circulars, meal & nap updates, and automated fee reminders for small administrative teams.",
            },
            {
              title: "Colleges & Training Institutes",
              desc: "Semester-wise fee schedules, department allocations, lecture attendance, university exam forms, and elective course enrolments.",
            },
            {
              title: "Hostels & Residential Schools",
              desc: "Room allocation, mess billing, visitor logbooks, gate pass authorizations, and real-time communication with remote guardians.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#0C0C0C] border border-white/[0.08] hover:border-orange-500/40 transition-colors space-y-2"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF3B00]" />
                {item.title}
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 7: BEFORE AND AFTER A SCHOOL ERP                             */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
            Operational Transformation
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Before and After a School ERP
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            See how automating administrative workflows transforms daily operations for Patna institutes.
          </p>
        </div>

        <div className="space-y-3 max-w-4xl mx-auto">
          {[
            {
              label: "Fee Collection & Receipts",
              before: "Fee receipts written by hand in duplicate books; long queues on due dates and frequent reconciliation errors.",
              after: "Instant digital receipts, dynamic UPI QR payments, and automated WhatsApp payment links directly to parents.",
            },
            {
              label: "Fee Dues & Enquiries",
              before: "Parents keep calling the office to ask about pending dues; staff must search through physical ledgers.",
              after: "Parents check their exact dues balance and make 1-click payments directly in the mobile app.",
            },
            {
              label: "Student Attendance",
              before: "Attendance marked in paper registers; parents hear about prolonged absence days or weeks later.",
              after: "Digital attendance marked via teacher app or biometric gate scanner with instant SMS/WhatsApp alerts.",
            },
            {
              label: "Exam Results & Marksheets",
              before: "Results prepared over several days; marks calculated manually with frequent clerical errors and reprints.",
              after: "Marks entered once; board-compliant report cards with percentages, grades, and ranks generated in 1 click.",
            },
            {
              label: "Admission Enquiries",
              before: "Enquiries noted on loose diary sheets; lost phone numbers lead to missed admission conversions.",
              after: "Every enquiry captured in the CRM, assigned to a counsellor, and tracked until confirmed admission.",
            },
            {
              label: "Owner Visibility",
              before: "Owner or principal must summon the accountant and wait for hours to know today's fee collections.",
              after: "Live mobile dashboard displaying daily fee collections, pending arrears, and attendance in real time.",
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
                  <span>After (Webflora ERP): {pair.label}</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-light">{pair.after}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 8: SCHOOL & COACHING ERP DEVELOPMENT COMPANY IN PATNA        */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto space-y-6 text-left">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 text-neutral-300 border border-white/10">
            Local Patna Engineering
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            School and Coaching ERP Development Company in Patna
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            Every institute works a little differently: fee heads, instalment schedules, batch timings, exam patterns, and report card layouts vary widely between CBSE schools, Bihar Board institutes, and competitive coaching academies. <strong className="text-white font-medium">Webflora Technologies</strong> is a Patna-based software development company that builds and customizes school and coaching ERP software around your exact process—not a rigid, one-size-fits-all national template.
          </p>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Our in-house Patna team covers comprehensive requirement analysis, UI/UX design, cloud web and mobile app development (Next.js, Node.js, PostgreSQL/MySQL, Flutter/React Native), hardware integrations (biometric fingerprint & face machines, thermal printers, barcode scanners, GPS trackers), SMS/WhatsApp Cloud API integrations, data migration from Excel, staff on-site training, and dedicated long-term technical support from our office at Mother Teresa Path, West Ramkrishna Nagar, Patna.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 9: CUSTOM ERP VS READY-MADE SCHOOL SOFTWARE                  */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
            Architecture Comparison
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Custom ERP vs. Ready-Made School Software
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Why growing Bihar schools and coaching institutes choose a tailored system over generic SaaS apps.
          </p>
        </div>

        <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0A0A]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                <th className="py-3 px-4 w-1/4">Feature / Aspect</th>
                <th className="py-3 px-4 w-5/12 text-[#FF3B00] font-bold">Webflora School ERP</th>
                <th className="py-3 px-4 w-1/3 text-neutral-400">Ready-Made School Software</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                {
                  aspect: "Cost Model",
                  webflora: "Transparent fixed setup or affordable yearly license with zero per-student hidden charges.",
                  readymade: "Often per-student or per-year subscription fee that rises steeply as student strength increases.",
                },
                {
                  aspect: "Fit & Customization",
                  webflora: "Configured around your exact fee heads, discount rules, batch timings, and report cards.",
                  readymade: "Rigid standard templates that force your institute to change its working process.",
                },
                {
                  aspect: "Institute Branding",
                  webflora: "Your school crest, custom app name, and personalized marksheet formats.",
                  readymade: "Prominent vendor branding displayed across receipts and apps.",
                },
                {
                  aspect: "Hardware & Integrations",
                  webflora: "Direct integration with biometric machines, WhatsApp API, GPS bus tracking, and UPI gateways.",
                  readymade: "Fixed vendor-approved accessories; rigid or non-existent external API options.",
                },
                {
                  aspect: "Data Ownership",
                  webflora: "Complete data sovereignty—choose dedicated cloud or self-hosted servers with full export rights.",
                  readymade: "Locked into multi-tenant vendor databases with difficult exit migration.",
                },
                {
                  aspect: "Local Support",
                  webflora: "Direct phone, WhatsApp, and on-site visits from our Patna engineering team.",
                  readymade: "Impersonal ticketing queues or national call centers with delayed responses.",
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
      {/* SECTION 10: STUDENT DATA SAFETY (DPDP ACT ALIGNED)                  */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/10 space-y-4 text-left">
          <div className="flex items-center gap-2 text-emerald-400">
            <Lock size={20} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">Privacy & Compliance</span>
          </div>
          <h2 className="text-2xl font-black text-white">
            Student & Guardian Data Safety
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            Student and parent records contain sensitive personal information: residential addresses, parent phone numbers, payment details, and academic marks. Webflora Technologies enforces bank-grade data security protocols aligned with India&apos;s Digital Personal Data Protection (DPDP) Act requirements:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Isolated Parent Logins</span>
              </div>
              <p className="text-neutral-400 text-[11px]">Parents can only access the data of their own registered child. Complete cross-student isolation.</p>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Encrypted Transport & Storage</span>
              </div>
              <p className="text-neutral-400 text-[11px]">All traffic is secured via SSL/TLS 256-bit encryption with encrypted database backups.</p>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Role-Based Access Control</span>
              </div>
              <p className="text-neutral-400 text-[11px]">Teachers cannot see fee receipts, cashiers cannot edit marks, and accountants cannot delete audit logs.</p>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Automated Daily Backups</span>
              </div>
              <p className="text-neutral-400 text-[11px]">Daily encrypted backups ensure zero loss of fee records or exam histories even during hardware failure.</p>
            </div>
          </div>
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
            Areas We Serve Across Patna & Bihar
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Our Patna-based engineers provide direct on-site setup, staff training, and fast support across every education hub.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] max-w-4xl mx-auto space-y-4 text-left">
          <div className="flex items-center gap-2 text-[#FF3B00]">
            <MapPin size={18} />
            <h3 className="text-sm font-bold uppercase tracking-wider">Patna City Local Hubs</h3>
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
              "Gandhi Maidan Area",
              "Anisabad",
              "Ashok Rajpath",
              "West Ramkrishna Nagar",
              "Khagaul",
            ].map((loc, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:border-[#FF3B00]/40 transition font-medium"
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
                "Fatuha",
                "Gaya",
                "Muzaffarpur",
                "Bhagalpur",
                "Darbhanga",
                "Purnia",
                "Arrah",
                "Samastipur",
                "Begusarai",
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
            We actively work with independent K-12 CBSE schools, state-board high schools, competitive JEE/NEET test-prep academies, computer training centres, and multi-campus educational societies across Bihar and neighboring states.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 12: HOW WE SET UP YOUR SCHOOL ERP                            */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
            Implementation Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            How We Set Up Your School ERP
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            A proven 6-step implementation designed to go live smoothly without disrupting daily classes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            {
              step: "01",
              title: "Requirement Study",
              desc: "We note your classes, fee heads, installment schedules, exam grading patterns, staff roles, and report card layouts.",
            },
            {
              step: "02",
              title: "Setup & Working Demo",
              desc: "We configure the ERP and demonstrate a live working demo populated with your institute's own sample data.",
            },
            {
              step: "03",
              title: "Data Import from Excel",
              desc: "We safely bring in existing student profiles, parent phone numbers, class sections, and pending fee arrears from Excel or legacy systems.",
            },
            {
              step: "04",
              title: "On-Site Staff Training",
              desc: "We train office staff, accountants, teachers, and principals on-site in Patna or online until every user is confident.",
            },
            {
              step: "05",
              title: "Parent App Launch",
              desc: "We help you onboard parents with their mobile login credentials, SMS broadcasts, and a clear 1-page quick-start guide.",
            },
            {
              step: "06",
              title: "Ongoing Local Support",
              desc: "Direct phone and WhatsApp support from our Patna team, along with continuous updates and feature enhancements.",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#0C0C0C] border border-white/[0.08] hover:border-[#FF3B00]/40 transition space-y-2 text-left relative overflow-hidden"
            >
              <div className="text-2xl font-black text-white/20 font-mono">{s.step}</div>
              <h3 className="text-base font-bold text-white">{s.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-3 rounded-xl bg-orange-950/20 border border-orange-500/25 max-w-2xl mx-auto text-xs text-orange-200 text-center">
          💡 <strong className="text-white">Pro Tip:</strong> We recommend launching at the beginning of an academic session or new term, and scheduling a 1-to-2 week parallel run alongside paper registers for peace of mind.
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 13: TRANSPARENT PRICING & WORKED EXAMPLE                     */}
      {/* -------------------------------------------------------------------- */}
      <section id="pricing" className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
            Transparent Pricing
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            School ERP Price in Patna
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Clear, predictable pricing based on student strength and institute requirements. Zero hidden per-student surcharges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {schoolPricingConfig.plans.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 rounded-3xl flex flex-col justify-between transition relative text-left ${
                plan.popular
                  ? "bg-gradient-to-b from-[#181818] to-[#0A0A0A] border-2 border-[#FF3B00] shadow-[0_0_35px_rgba(255,59,0,0.25)]"
                  : "bg-white/[0.02] border border-white/10 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#FF3B00] text-white text-[10px] font-bold uppercase tracking-wider shadow">
                  Most Popular
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-orange-400 uppercase font-semibold">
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
                        <Check size={13} className="text-[#FF3B00] shrink-0 mt-0.5" />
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
                      ? "bg-[#FF3B00] hover:bg-orange-600 text-white shadow-lg shadow-[#FF3B00]/40"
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

        {/* Worked Pricing Example Card */}
        <div className="mt-10 p-6 rounded-2xl bg-white/[0.02] border border-white/10 max-w-3xl mx-auto text-left space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
            <DollarSign size={15} />
            <span>Real-World Cost Example: Patna K-12 School</span>
          </div>
          <div className="text-sm font-bold text-white">
            A school with {schoolPricingConfig.workedExample.studentCount} students on the {schoolPricingConfig.workedExample.planName} pays:
          </div>
          <div className="text-xl font-black text-emerald-400 font-mono">
            {schoolPricingConfig.workedExample.investment}
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed font-light">
            {schoolPricingConfig.workedExample.perStudentCost}. {schoolPricingConfig.workedExample.includes}
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 14: CASE STUDY                                               */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121212] via-[#0D0D0D] to-[#070707] border border-white/10 text-left space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-[#FF3B00] flex items-center justify-center font-bold">
                <School size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-400 uppercase">Case Study • Kankarbagh, Patna</span>
                <h3 className="text-base font-bold text-white">St. Jude&apos;s Academy (650 Students)</h3>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20">
              Fee Dues Reduced by 74%
            </span>
          </div>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            Before implementing Webflora School ERP, the school relied on manual receipt books and handwritten attendance registers. By the end of each academic quarter, over ₹12 Lakhs in fee arrears remained uncollected because parents claimed they never received due slips. Report card compilation took 8 days of teacher overtime.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Quarterly Dues Recovered</div>
              <div className="text-lg font-black text-emerald-400 font-mono">₹8.9 Lakhs</div>
              <div className="text-[10px] text-neutral-500">via automated WhatsApp reminders</div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Report Card Generation</div>
              <div className="text-lg font-black text-white font-mono">Under 4 Hours</div>
              <div className="text-[10px] text-neutral-500">Down from 8 days previously</div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="text-xs text-neutral-400 font-mono">Parent App Adoption</div>
              <div className="text-lg font-black text-orange-400 font-mono">91% Parents</div>
              <div className="text-[10px] text-neutral-500">Active on Android / Web App</div>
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
            Why Bihar Institutes Partner With Webflora
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400">
            Local accountability, transparent pricing, and robust software designed for Patna realities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: "Patna-Based Local Team",
              desc: "We are headquartered right here at Mother Teresa Path, West Ramkrishna Nagar. When you need help or training, our engineers can visit your campus in person.",
              icon: MapPin,
            },
            {
              title: "Zero Per-Student Recurring Tax",
              desc: "Unlike national SaaS aggregators that penalize your growth by raising monthly fees per child, we offer predictable, transparent ownership plans.",
              icon: DollarSign,
            },
            {
              title: "Board-Compliant Custom Formats",
              desc: "We tailor marksheets, grading rules, and fee receipts to match your exact CBSE, ICSE, or Bihar State Board guidelines.",
              icon: BookOpen,
            },
            {
              title: "Seamless Hardware Integration",
              desc: "We configure plug-and-play biometric machines, RFID student cards, thermal printers, and GPS bus trackers with zero hassle.",
              icon: Layers,
            },
            {
              title: "Complete Data Migration",
              desc: "Don't worry about typing student names again. We migrate your complete student history, class rolls, and fee dues from Excel into the ERP.",
              icon: Database,
            },
            {
              title: "Direct WhatsApp & Phone Support",
              desc: "Get instant assistance from real software engineers who understand your institute, not robotic call-centre queues.",
              icon: PhoneCall,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-[#FF3B00]/40 transition space-y-2 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center">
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
      <RelatedSoftwareSection currentSlug="/school-erp-software-in-patna" />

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
            Everything you need to know about school and coaching ERP software in Patna, Bihar.
          </p>
        </div>

        <div className="space-y-3">
          {schoolFaqData.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-[#0A0A0A] overflow-hidden transition"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                className="w-full py-4 px-5 flex items-center justify-between text-left text-sm sm:text-base font-bold text-white hover:text-orange-400 transition cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={16}
                  className={`text-neutral-400 shrink-0 ml-3 transition-transform duration-200 ${
                    openFaq === index ? "rotate-180 text-[#FF3B00]" : ""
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
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/25">
              Personalized Walkthrough
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Book a Free School ERP Demo
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto">
              See how fee collection, attendance, custom report cards, and the parent app work with your own institute data. We can visit your school in Patna or connect via screen share.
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
                  placeholder="e.g. Principal Rajesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3B00] transition"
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
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3B00] transition font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">Institute Type</label>
                <select
                  value={formData.instituteType}
                  onChange={(e) => setFormData({ ...formData, instituteType: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#FF3B00] transition"
                >
                  <option value="K-12 School">K-12 School (CBSE / ICSE / Bihar Board)</option>
                  <option value="Coaching Institute">Coaching Institute (JEE / NEET / Gov)</option>
                  <option value="Playschool / Preschool">Playschool / Preschool</option>
                  <option value="College / Degree Institute">College / Degree Institute</option>
                  <option value="Multi-Branch Educational Group">Multi-Branch Educational Group</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 uppercase">Approx. Student Count</label>
                <select
                  value={formData.studentCount}
                  onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#FF3B00] transition"
                >
                  <option value="Under 300 Students">Under 300 Students</option>
                  <option value="300 - 1,000 Students">300 - 1,000 Students</option>
                  <option value="1,000 - 2,500 Students">1,000 - 2,500 Students</option>
                  <option value="2,500+ Students (Multi-Branch)">2,500+ Students (Multi-Branch)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-neutral-300 uppercase">Specific Requirements (Optional)</label>
              <textarea
                rows={3}
                placeholder="e.g. Need parent app with UPI fees, biometric gate punch, and CBSE report cards..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3B00] transition"
              />
            </div>

            {formStatus.error && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs text-center">
                {formStatus.error}
              </div>
            )}

            {formStatus.success && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs text-center font-medium">
                ✓ Thank you! Our Patna education software specialist will contact you within 2 hours to arrange your live demo.
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus.loading}
              className="w-full py-3 rounded-xl bg-[#FF3B00] hover:bg-orange-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#FF3B00]/40 transition disabled:opacity-50 cursor-pointer"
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
      {/* SECTION 18: FINAL CTA BANNER                                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Ready to Automate Your School or Coaching Centre?
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-light">
            Join forward-thinking institutes in Patna and Bihar that save hours every week, eliminate fee leakage, and delight parents.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#demo-form"
              className="px-6 py-3 rounded-xl bg-[#FF3B00] hover:bg-orange-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#FF3B00]/40 transition"
            >
              <span>Get Free Institute Consultation</span>
              <ArrowRight size={15} />
            </a>
            <a
              href="tel:+918540814729"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition"
            >
              <PhoneCall size={15} className="text-[#FF3B00]" />
              <span>Call Us: +91 85408 14729</span>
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
          href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20need%20a%20free%20demo%20of%20your%20School%20ERP%20Software%20in%20Patna."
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
