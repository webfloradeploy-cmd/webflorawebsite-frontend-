"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import {
  CheckCircle2,
  ArrowRight,
  Shield,
  Zap,
  Star,
  Check,
  Layers,
  Phone,
  Building2,
  Sparkles,
  Receipt,
  Warehouse,
  Factory,
  BarChart3,
  Users,
  Lock,
  FileText,
  Smartphone,
  AlertCircle,
  X,
  ChevronDown,
  TrendingUp,
  MapPin,
  Boxes,
  Truck,
  PackageCheck,
  CreditCard,
  Percent,
} from "lucide-react";

import { erpPricingConfig } from "../../src/data/erp-pricing";
import { erpFaqData } from "../../src/data/erp-faq";
import ClientMarquee from "../Components/ClientMarquee";
import API_BASE_URL from "../config";
import RelatedSoftwareSection from "../Components/RelatedSoftwareSection";

/* ─────────────────────────────────────────────────────────────────
   PREMIUM ERP OPERATIONS HUB MOCKUP (Hero Right Interactive Simulator)
───────────────────────────────────────────────────────────────── */
const ErpOperationsMockup = () => {
  const [activeTab, setActiveTab] = useState("inventory"); // 'inventory' | 'billing' | 'production'
  const [activeWarehouse, setActiveWarehouse] = useState("patliputra");

  const warehouses = [
    { id: "patliputra", name: "Patliputra Central", items: "1,420 SKUs", utilization: "84%", status: "Optimal" },
    { id: "fatuha", name: "Fatuha Plant Godown", items: "890 SKUs", utilization: "92%", status: "High Stock" },
    { id: "bihta", name: "Bihta Regional Depot", items: "640 SKUs", utilization: "68%", status: "Reorder Triggered" },
  ];

  const stockItems = [
    { name: "50kg Premium Agro Feed Bag", sku: "FDR-AG-50K", godown: "Fatuha Plant", stock: "1,240 Bags", reorder: "200 Bags", status: "In Stock", batch: "B-2026-08" },
    { name: "Industrial Grade Solar Inverter 10kVA", sku: "SLR-INV-10K", godown: "Patliputra Central", stock: "28 Units", reorder: "10 Units", status: "Low Stock", batch: "B-2026-03" },
    { name: "Galvanized Steel Pipe 2-inch", sku: "STL-PIP-02", godown: "Bihta Depot", stock: "450 Bundles", reorder: "100 Bundles", status: "In Stock", batch: "B-2026-11" },
  ];

  return (
    <div className="relative w-full">
      {/* Radiant ambient background glows */}
      <div className="absolute -top-12 -right-8 w-80 h-80 bg-[#FF3B00]/25 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating 3D Badge 1 (Top Left) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="hidden sm:flex absolute -top-4 -left-3 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-emerald-500/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
      >
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-[10px] font-mono font-bold text-emerald-400">⚡ Multi-Godown Live Sync Active</span>
      </motion.div>

      {/* Floating 3D Badge 2 (Bottom Right) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="hidden sm:flex absolute -bottom-4 -right-2 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-[#FF3B00]/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
      >
        <Receipt size={13} className="text-[#FF3B00]" />
        <span className="text-[10px] font-mono font-bold text-orange-300">✓ 1-Click GST Invoice &amp; E-Way Bill</span>
      </motion.div>

      {/* Main Glassmorphic Dashboard Window */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#141414]/98 via-[#0C0C0C]/98 to-[#060606] border border-white/[0.12] p-4 sm:p-6 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl space-y-4 overflow-hidden">
        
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
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#FF3B00] to-orange-600 flex items-center justify-center text-white font-black text-[10px] shadow-sm shadow-[#FF3B00]/40">
                ERP
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-tight">Webflora ERP Hub</div>
                <div className="text-[9px] text-neutral-400 font-mono">Patna Unified Command</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Sync
            </span>
          </div>
        </div>

        {/* Responsive Full-Width Segmented Tab Row */}
        <div className="grid grid-cols-3 gap-1 sm:gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("inventory")}
            className={`py-1.5 px-1.5 sm:px-2 rounded-lg font-bold transition-all cursor-pointer text-center truncate ${
              activeTab === "inventory"
                ? "bg-[#FF3B00] text-white shadow-md shadow-[#FF3B00]/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            📦 Stock &amp; Godown
          </button>
          <button
            onClick={() => setActiveTab("billing")}
            className={`py-1.5 px-1.5 sm:px-2 rounded-lg font-bold transition-all cursor-pointer text-center truncate ${
              activeTab === "billing"
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            🧾 GST Billing
          </button>
          <button
            onClick={() => setActiveTab("production")}
            className={`py-1.5 px-1.5 sm:px-2 rounded-lg font-bold transition-all cursor-pointer text-center truncate ${
              activeTab === "production"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            🏭 Production
          </button>
        </div>

        {/* Real-Time Operational KPI Strip */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 text-left">
          <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Godown Stock</div>
            <div className="text-xs sm:text-xl font-black text-white font-mono mt-0.5">₹4.82 Cr</div>
            <div className="text-[8px] sm:text-[9px] text-emerald-400 font-mono font-semibold">3 Godowns Live</div>
          </div>
          <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Monthly Billing</div>
            <div className="text-xs sm:text-xl font-black text-orange-400 font-mono mt-0.5">₹89.4 L</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">1,240 Invoices</div>
          </div>
          <div className="p-2 sm:p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Receivables</div>
            <div className="text-xs sm:text-xl font-black text-amber-400 font-mono mt-0.5">₹14.2 L</div>
            <div className="text-[8px] sm:text-[9px] text-emerald-400 font-mono">Auto-Alerts On</div>
          </div>
        </div>

        {/* Dynamic Display Panel */}
        {activeTab === "inventory" && (
          <div className="space-y-3 text-left">
            {/* Warehouse Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-[11px]">
              {warehouses.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setActiveWarehouse(w.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    activeWarehouse === w.id
                      ? "bg-white/10 border-[#FF3B00] text-white"
                      : "bg-white/[0.02] border-white/5 text-neutral-400 hover:text-white"
                  }`}
                >
                  🏢 {w.name} <span className="font-mono text-[10px] text-neutral-400">({w.items})</span>
                </button>
              ))}
            </div>

            {/* Inventory Items List */}
            <div className="space-y-2">
              {stockItems.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-[#161616] border border-white/[0.07] flex items-center justify-between text-xs hover:border-white/20 transition-all">
                  <div className="space-y-0.5 max-w-[65%]">
                    <div className="font-bold text-white truncate">{item.name}</div>
                    <div className="flex items-center gap-2 text-[10px] text-neutral-400 font-mono">
                      <span>SKU: {item.sku}</span>
                      <span>·</span>
                      <span className="text-orange-400">{item.batch}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-white text-xs">{item.stock}</div>
                    <span className={`inline-block text-[9px] font-mono px-2 py-0.2 rounded-full border ${
                      item.status === "Low Stock"
                        ? "bg-rose-500/15 text-rose-400 border-rose-500/30"
                        : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "billing" && (
          <div className="p-3.5 rounded-xl bg-[#09150E] border border-emerald-500/25 space-y-3 text-left">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-500/20">
              <div className="flex items-center gap-2">
                <Receipt className="text-emerald-400" size={16} />
                <div>
                  <div className="text-xs font-bold text-white">GST Tax Invoice #WF-2026-8941</div>
                  <div className="text-[9px] text-emerald-400/80 font-mono">HSN/SAC: 8471 • Reverse Charge: NO</div>
                </div>
              </div>
              <span className="text-[9px] font-mono text-emerald-300 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/20">
                ✓ E-Invoice Active
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/20 text-neutral-200 space-y-1">
                <div className="flex justify-between text-[11px] text-white">
                  <span>Buyer: Magadh Trading Corp, Patna</span>
                  <span className="font-mono font-bold">GSTIN: 10AABCM8921P1Z4</span>
                </div>
                <div className="flex justify-between text-[10px] text-neutral-300 font-mono pt-1 border-t border-emerald-500/15">
                  <span>Subtotal: ₹1,50,000</span>
                  <span>CGST (9%): ₹13,500</span>
                  <span>SGST (9%): ₹13,500</span>
                </div>
                <div className="flex justify-between text-xs text-emerald-300 font-mono font-black pt-1">
                  <span>Total Payable: ₹1,77,000</span>
                  <span>E-Way Bill: #891274981290</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-emerald-400">
              <span>Automatic Stock Deduction: 40 Bags Patliputra Godown</span>
              <span className="text-neutral-300">WhatsApp PDF Dispatched ✓✓</span>
            </div>
          </div>
        )}

        {activeTab === "production" && (
          <div className="p-3.5 rounded-xl bg-[#090F1A] border border-blue-500/25 space-y-3 text-left">
            <div className="flex items-center justify-between pb-2 border-b border-blue-500/20">
              <div className="flex items-center gap-2">
                <Factory className="text-blue-400" size={16} />
                <div>
                  <div className="text-xs font-bold text-white">Bill of Materials (BOM) &amp; Work Order #WO-418</div>
                  <div className="text-[9px] text-blue-400/80 font-mono">Fatuha Manufacturing Unit</div>
                </div>
              </div>
              <span className="text-[9px] font-mono text-blue-300 px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/20">
                Batch in Progress
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-blue-950/50 border border-blue-500/20 text-neutral-200 space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-white font-medium">Finished Good: 500 Bags Cattle Feed</span>
                  <span className="text-emerald-400 font-mono">Yield: 98.4%</span>
                </div>
                <div className="space-y-1 text-[10px] text-neutral-300 font-mono">
                  <div className="flex justify-between">
                    <span>Raw Maize Grain (Consumed):</span>
                    <span>14.2 Tons</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Protein Premix &amp; Minerals:</span>
                    <span>3.8 Tons</span>
                  </div>
                  <div className="flex justify-between text-rose-300">
                    <span>Production Scrap / Wastage:</span>
                    <span>1.6% (Within Tolerance)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-blue-400">
              <span>Direct Finished Stock Transfer: Ready for Dispatch</span>
              <span className="text-neutral-400">Operator: Amit K.</span>
            </div>
          </div>
        )}

        {/* Quick Action Footer Strip */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-2 text-neutral-300">
            <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
            <span className="text-[11px] font-medium">1-Click Tally Prime export &amp; automated e-way bill generation</span>
          </div>
          <span className="text-[10px] font-mono text-orange-400 font-bold shrink-0">Live Audit Trail</span>
        </div>

      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────────────────────────── */
export default function ErpSoftwarePatnaPage() {
  const [activeIndustryTab, setActiveIndustryTab] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Lead Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessType: "Manufacturing & Production",
    teamSize: "5 - 15 users",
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

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormErrorMessage("Please enter your name");
      return;
    }
    if (!validateIndianPhone(formData.phone)) {
      setPhoneError("Please enter a valid 10-digit Indian phone number");
      return;
    }
    if (formData.website) {
      setFormStatus("success");
      return;
    }

    setFormStatus("loading");
    setFormErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/api/public/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          service: "ERP Software in Patna",
          projectScope: `Business Type: ${formData.businessType} | Team Size: ${formData.teamSize} | Details: ${formData.message || "Requesting ERP demo"}`,
          honeypot: formData.website,
        }),
      });

      if (res.ok) {
        setFormStatus("success");
        setFormData({
          name: "",
          phone: "",
          businessType: "Manufacturing & Production",
          teamSize: "5 - 15 users",
          message: "",
          website: "",
        });
      } else {
        const errorData = await res.json().catch(() => ({}));
        setFormStatus("error");
        setFormErrorMessage(
          errorData.message || "Failed to submit. Please contact us directly on WhatsApp."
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

  /* ── 7 Signs Your Business Needs an ERP ── */
  const warningSigns = [
    { title: "Stock in Registers Doesn't Match Godowns", desc: "Physical inventory counts never reconcile with billing records, resulting in stockouts, overstocking, and pilferage.", icon: Warehouse },
    { title: "Billing, Purchase & Accounts in Disconnected Tools", desc: "Sales happens in one software, purchase bills sit in physical files, and accountants re-type entries into Tally weeks later.", icon: AlertCircle },
    { title: "Waiting Until Month-End to Know Actual Profit", desc: "Leadership operates blind mid-month with zero visibility into live margins, pending vendor liabilities, or cash flow.", icon: TrendingUp },
    { title: "Staff Waste Hours Re-Entering Identical Data", desc: "Clerks manually duplicate data across Excel sheets, challans, gate passes, and tax registers instead of fulfilling orders.", icon: FileText },
    { title: "Running Multi-Branch or Godown Operations Blind", desc: "Transfers between depots in Patliputra, Fatuha, or Bihta cause stock confusion, delayed shipments, and double-dispatch.", icon: Boxes },
    { title: "Raw Material & Production Wastage Untracked", desc: "Manufacturing units cannot accurately calculate raw material consumption per batch, leading to unbudgeted cost leaks.", icon: Factory },
    { title: "Monthly GST Filing Is an Exhausting Scramble", desc: "Reconciling e-way bills, delivery challans, and invoices at month-end takes days of manual sorting and error corrections.", icon: Receipt },
  ];

  /* ── 11 Key Modules ── */
  const erpModules = [
    { title: "Inventory & Warehouse Control", desc: "Track stock by SKU, batch, godown, and branch with automated low-stock alerts, barcode scanning, and inter-godown transfers.", icon: Warehouse, accent: "text-blue-400" },
    { title: "Sales & GST Billing", desc: "Generate professional GST tax invoices, quotations, orders, delivery challans, and credit notes with 1-click WhatsApp PDF sharing.", icon: Receipt, accent: "text-emerald-400" },
    { title: "Purchase & Vendor Management", desc: "Streamline purchase orders, vendor rates, goods receipt notes (GRN), and track supplier payment credit timelines accurately.", icon: Truck, accent: "text-orange-400" },
    { title: "Accounts & GST Filing Reports", desc: "Complete general ledger, party-wise receivables and payables, automated GSTR-1/3B summary reports, and 1-click Tally Prime export.", icon: CreditCard, accent: "text-purple-400" },
    { title: "Production & Manufacturing (BOM)", desc: "Manage multi-level Bill of Materials, production work orders, raw material stage consumption, finished goods stock, and scrap tracking.", icon: Factory, accent: "text-cyan-400" },
    { title: "Dealer & Distributor Network", desc: "Empower distributors with dealer price lists, credit limits, promotional scheme tracking, order collection, and outstanding alerts.", icon: Users, accent: "text-amber-400" },
    { title: "Integrated HRMS & Payroll", desc: "Directly connected with biometric attendance, leave management, advance deductions, and automated monthly salary calculations.", icon: PackageCheck, accent: "text-pink-400" },
    { title: "CRM & Inbound Lead Tracking", desc: "Connect incoming trade enquiries, quotations, and negotiation stages directly into confirmed sales orders without re-typing.", icon: Zap, accent: "text-emerald-400" },
    { title: "Executive Reports & Dashboards", desc: "Monitor live gross profit, branch-wise sales velocity, aging receivables, and warehouse capacity from any smartphone.", icon: BarChart3, accent: "text-rose-400" },
    { title: "Role-Based Access & Audit Logs", desc: "Ensure billing clerks, storekeepers, and managers view only authorized data, with an immutable audit trail of every entry and edit.", icon: Lock, accent: "text-indigo-400" },
    { title: "Owner & Field Mobile Access", desc: "Progressive web and mobile apps allowing business owners and field sales executives to check stock and log receipts anywhere in Bihar.", icon: Smartphone, accent: "text-blue-400" },
  ];

  /* ── Industry Tabs ── */
  const industryTabs = [
    {
      title: "Manufacturers",
      icon: Factory,
      headline: "Industrial Manufacturing Units in Patliputra, Bihta & Fatuha",
      desc: "Manage raw material procurement, multi-stage production orders, bill of materials (BOM), scrap monitoring, and finished goods inventory in one unified flow.",
      bullets: ["Multi-level Bill of Materials (BOM) setup", "Production batch costing & yield analysis", "Scrap & raw material wastage controls", "Finished goods quality check & dispatch"],
      link: "/it-company-in-patna/software-development-company-in-patna",
    },
    {
      title: "Distributors & Wholesalers",
      icon: Truck,
      headline: "Commercial Wholesalers & FMCG Distributors in Bihar",
      desc: "Control multiple godowns, track dealer-wise outstanding balances, enforce strict credit limits, and automate staged dealer trade discount schemes.",
      bullets: ["Consolidated stock across multi-city godowns", "Dealer credit limits & payment recovery alerts", "Inter-godown transfer dispatch challans", "1-Click automated GST billing with e-Way bills"],
      link: "/billing-software-in-patna",
    },
    {
      title: "Retail & Multi-Store",
      icon: Boxes,
      headline: "Retail Chains & Showrooms in Patna",
      desc: "Connect point-of-sale (POS) billing across multiple retail outlets, manage barcode scanning, customer purchase histories, and centralized replenishment.",
      bullets: ["Fast barcode POS billing counters", "Centralized warehouse-to-store stock transfers", "Customer loyalty & return purchase histories", "Consolidated daily cash drawer reconciliation"],
      link: "/billing-software-in-patna",
    },
    {
      title: "Agro & Food Processing",
      icon: Warehouse,
      headline: "Cattle Feed, Grain Mills & Cold Storage Units in Bihar",
      desc: "Manage raw crop procurement, farmer batch tracking, moisture/quality deductions, packaging stock, and strict expiry date monitoring.",
      bullets: ["Batch-wise expiry & FIFO stock management", "Farmer / mandi procurement purchase slips", "Cold storage chamber inventory tracking", "Integrated delivery route dispatch slips"],
      link: "/it-company-in-patna/software-development-company-in-patna",
    },
    {
      title: "Schools & Colleges",
      icon: Building2,
      headline: "Educational Institutions, Colleges & Coaching Centers",
      desc: "Unify student admission enquiries, fee installments, online payment receipts, exam marks, and teacher payroll into a comprehensive campus ERP.",
      bullets: ["Student fee collection & overdue SMS alerts", "Classroom biometric attendance sync", "Online admission & document verification", "Integrated with School ERP software"],
      link: "/school-erp-software",
    },
    {
      title: "Hospitals & Healthcare",
      icon: Shield,
      headline: "Hospitals, Nursing Homes & Specialist Clinics in Patna",
      desc: "Manage patient OPD registrations, IPD bed allocations, in-house pharmacy batch stock, diagnostic reports, and Ayushman Bharat / TPA billing.",
      bullets: ["Centralized patient medical record registry", "In-house pharmacy stock & expiry tracking", "Doctor consultation fee & OPD billing", "Integrated with EHR software"],
      link: "/electronic-health-records-software",
    },
    {
      title: "Construction & Real Estate",
      icon: MapPin,
      headline: "Real Estate Developers & Infrastructure Contractors",
      desc: "Track site construction material procurement (cement, steel, sand), contractor running bills, equipment deployment, and project budget milestones.",
      bullets: ["Site-wise raw material delivery tracking", "Subcontractor work orders & measurement books", "Project milestone cost variance analytics", "Integrated with Real Estate CRM"],
      link: "/crm-software-in-patna",
    },
  ];

  /* ── Before & After an ERP ── */
  const beforeAfterData = [
    {
      before: "Stock counted manually in registers, frequently resulting in inventory mismatches and stockouts.",
      after: "Live stock updated by godown and branch the instant an invoice or purchase receipt is generated.",
    },
    {
      before: "Billing entered in local tools and re-typed into Tally weeks later, creating delayed accounts.",
      after: "Data entered once flows everywhere: inventory deducts, invoices print, and ledgers update instantly.",
    },
    {
      before: "Dealer outstanding tracked in diaries; follow-up calls are forgotten until credit limits are blown.",
      after: "Dealer-wise outstanding dashboards with automated WhatsApp payment reminders and credit stop flags.",
    },
    {
      before: "Gross profit and cash flow unknown until the accountant closes the books at month-end.",
      after: "Real-time owner dashboard showing live sales, gross margins, and bank balances directly on mobile.",
    },
    {
      before: "GST data compiled by manually gathering physical paper invoices and sorting through spreadsheets.",
      after: "100% GST-ready tax reports with HSN summaries and 1-click export for smooth GSTR filing.",
    },
    {
      before: "Business owners must physically visit the shop or godown daily to verify cash and stock.",
      after: "Monitor all godowns, cash balances, and branch dispatches from anywhere on your smartphone.",
    },
  ];

  /* ── Comparison Table Data ── */
  const comparisonData = [
    {
      feature: "Cost Model",
      webflora: "Fixed one-time project fee with optional 100% full source code ownership. Zero recurring per-user fees.",
      saas: "Expensive monthly or annual license fees per user. Costs balloon exponentially as your company expands.",
    },
    {
      feature: "Workflow Fit",
      webflora: "Custom-built around your exact godown locations, pricing rules, approval hierarchies, and billing formats.",
      saas: "Rigid standard templates. Forces your business to change how you work to fit the software's constraints.",
    },
    {
      feature: "Modular Scalability",
      webflora: "Start with Billing and Inventory today; activate Production, HRMS, and CRM whenever you are ready.",
      saas: "Bloated bundles. You pay for dozens of unused features while missing local customization.",
    },
    {
      feature: "Hardware & API Integrations",
      webflora: "Direct integration with local barcode scanners, weighing scales, biometric clocks, WhatsApp, and Tally.",
      saas: "Limited to proprietary listed connectors; custom hardware integration is often impossible or heavily billed.",
    },
    {
      feature: "Data Sovereignty",
      webflora: "You own and control your database. Host on your own local server or private cloud with automated backups.",
      saas: "Your confidential trade margins and dealer pricing reside on third-party servers with vendor lock-in.",
    },
    {
      feature: "Local Support in Bihar",
      webflora: "Direct on-site deployment, staff training, and ongoing WhatsApp support from our local Patna engineering team.",
      saas: "Impersonal call centers, slow ticketing portals, and expensive certified implementation consultants.",
    },
  ];

  /* ── 5-Step Delivery Roadmap ── */
  const deliverySteps = [
    {
      step: "01",
      title: "Business Study & Department Mapping",
      desc: "Our Patna engineers visit your office or conduct in-depth discovery to map your inventory flow, godown locations, sales channels, GST invoicing structures, and approval steps.",
    },
    {
      step: "02",
      title: "Blueprint, UI Wireframes & Prototype Demo",
      desc: "You review and approve interactive screens and tailored database models before code development starts, ensuring complete alignment with your operational workflows.",
    },
    {
      step: "03",
      title: "Phased Modular Build & Integration",
      desc: "We construct and deliver modules in structured phases: Core Billing & Multi-Godown Stock first, followed by Purchase Management, Accounts, and Manufacturing.",
    },
    {
      step: "04",
      title: "Data Migration & Hands-on Staff Training",
      desc: "We securely import your item master catalogs, barcodes, customer ledgers, and opening balances from Excel/Tally, and conduct hands-on training for billing clerks and godown managers.",
    },
    {
      step: "05",
      title: "Parallel Run, Go-Live & On-Site Patna Support",
      desc: "We run the ERP alongside your existing process to verify ledger accuracy, followed by seamless full deployment, regular feature enhancements, and local Bihar support.",
    },
  ];

  /* ── Case Studies ── */
  const caseStudies = [
    {
      client: "Feedrani Agro & Cattle Feed",
      industry: "Manufacturing & Agro Processing",
      city: "Bihta / Patna, Bihar",
      challenge: "Managing raw crop procurement from multiple mandis, production batch yield variance, and multi-godown stock distribution created constant inventory mismatches.",
      solution: "Webflora built a custom Manufacturing & Distribution ERP featuring multi-level BOM, moisture quality deduction calculators, live godown stock, and automated GST billing.",
      result: "Achieved 99.2% stock reconciliation accuracy across 3 godowns and saved 18 hours per week in billing and dispatch coordination.",
      quote: "Webflora's custom ERP gave us complete transparency from raw maize procurement at the mandi to final dealer delivery across Bihar.",
    },
    {
      client: "Diamond Resort & Hospitality",
      industry: "Hospitality & Banquet Operations",
      city: "Patna, Bihar",
      challenge: "Banquet event bookings, kitchen raw food inventory, restaurant billing, and room management were handled across separate disconnected registers.",
      solution: "Integrated ERP managing event contracts, staged milestone billing, kitchen ingredient consumption, and real-time banquet hall availability.",
      result: "Eliminated double-booking errors completely and provided the management team with instant daily revenue and raw material cost reports on mobile.",
      quote: "Having our banquet bookings, billing, and kitchen stock in one system transformed how we run operations and serve guests.",
    },
  ];

  /* ── Animations ── */
  const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };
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
                  ENTERPRISE ERP &amp; OPERATIONS • PATNA, BIHAR
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/25 rounded-full px-3 py-1">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span className="text-[11px] font-semibold text-amber-300">4.9 Google Score (52+ Reviews)</span>
              </div>
            </motion.div>

            {/* Symmetrical High-Impact H1 Heading */}
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black tracking-tight leading-[1.14] text-white">
              ERP Software in Patna, Bihar
              <span className="block mt-2 sm:mt-2.5 text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF3B00] via-orange-400 to-amber-300">
                Run Inventory, Billing, Accounts &amp; Production in One System
              </span>
            </motion.h1>

            {/* Punchy, Readable Intro */}
            <motion.p variants={fadeUp} className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed max-w-xl">
              If your stock is in one register, billing in another software, and accounts in a third, nobody sees the real picture of the business. Webflora Technologies builds custom <strong className="text-white font-medium">ERP software in Patna</strong> that unifies sales, purchase, multi-godown inventory, GST billing, and manufacturing into a single live dashboard—with <strong className="text-white font-medium">zero per-user monthly fees</strong>.
            </motion.p>

            {/* High-Impact Benefit Cards */}
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {[
                { title: "Live Multi-Godown Stock", desc: "Real-time sync across all branches & depots", icon: Warehouse, color: "text-blue-400" },
                { title: "1-Click GST & E-Way Bill", desc: "Auto HSN, tax breakdown & WhatsApp sharing", icon: Receipt, color: "text-emerald-400" },
                { title: "100% Code & Data Ownership", desc: "Fixed project fee, zero per-user software tax", icon: Lock, color: "text-orange-400" },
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
                href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20want%20an%20ERP%20demo%20for%20my%20business"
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
              <span className="flex items-center gap-1.5"><Shield size={13} className="text-emerald-400" /> 100% Data Sovereignty</span>
              <span className="flex items-center gap-1.5"><Zap size={13} className="text-orange-400" /> Instant Tally Prime Sync</span>
              <span className="flex items-center gap-1.5"><MapPin size={13} className="text-purple-400" /> Patna On-Site Support</span>
            </motion.div>

          </motion.div>

          {/* Right Column: Animated Interactive ERP Operations Hub */}
          <motion.div
            className="lg:col-span-5 relative w-full"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <ErpOperationsMockup />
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
          SECTION 3 — WHAT IS ERP SOFTWARE?
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="relative p-8 sm:p-12 rounded-[2rem] overflow-hidden border border-white/[0.08]"
          style={{ background: "linear-gradient(135deg, rgba(255,59,0,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(59,130,246,0.05) 100%)" }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B00]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-5 relative max-w-3xl text-left">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Core Architecture
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              What is ERP Software?
            </h2>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-light">
              ERP (Enterprise Resource Planning) software connects the main operational departments of a business into one centralized system. When a sales invoice is created, inventory automatically deducts from the correct warehouse, GST tax records are computed, and outstanding dealer amounts reflect in accounts with zero duplicate data entry.
            </p>

            <p className="text-neutral-300 text-base leading-relaxed font-light">
              For businesses across Patna, Fatuha, Bihta, and Bihar, where operations span wholesale distribution, retail showrooms, and manufacturing plants, our ERP software eliminates manual errors, speeds up order dispatches, and gives business owners real-time financial clarity.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {["Single Source of Truth", "Automated Multi-Godown Sync", "Real-Time Profit Visibility", "Automated GST & E-Way Bills"].map((tag) => (
                <span key={tag} className="flex items-center gap-1.5 text-xs font-mono text-neutral-300 bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1.5">
                  <CheckCircle2 size={12} className="text-emerald-400" /> {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — SIGNS YOUR BUSINESS NEEDS AN ERP (7 CARDS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Operational Red Flags
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Signs Your Business Needs an ERP
            </h2>
            <p className="text-neutral-400 text-base font-light">
              If your operations experience any of these friction points, disconnected tools and spreadsheets are bleeding profit.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {warningSigns.map((sign, idx) => {
              const SignIcon = sign.icon;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className="p-7 rounded-2xl bg-[#0A0A0A] border border-white/[0.08] hover:border-rose-500/30 transition-all duration-300 space-y-4 relative overflow-hidden group text-left"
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
                    Friction Point #{idx + 1}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — 11 KEY MODULES OF OUR ERP SOFTWARE
      ══════════════════════════════════════════════════════════ */}
      <section id="modules" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Engineered For Scalability
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Key Modules of Our ERP Software
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Modular architecture built around how Bihar and Indian enterprises manage stock, billing, and distribution.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {erpModules.map((mod, idx) => {
              const ModIcon = mod.icon;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className="p-7 rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.08] hover:border-[#FF3B00]/40 transition-all duration-300 space-y-4 relative group text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center ${mod.accent} group-hover:scale-110 transition-transform`}>
                      <ModIcon size={22} />
                    </div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                      Module {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">
                    {mod.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6 — ERP FOR DIFFERENT BUSINESSES IN PATNA (TABS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Domain Blueprints
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              ERP for Different Businesses in Patna
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Every vertical operates with unique inventory rules, price structures, and approvals. Explore our industry-tailored workflows.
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
              className="mt-8 max-w-5xl mx-auto p-8 sm:p-12 rounded-3xl bg-[#0A0A0A] border border-white/[0.08] relative overflow-hidden text-left"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF3B00]/8 rounded-full blur-3xl pointer-events-none" />

              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <div className="space-y-5">
                  <span className="text-[10px] font-mono text-[#FF3B00] uppercase font-bold tracking-widest">
                    Tailored Workflow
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
                      <span>Explore Connected Solution</span>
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
          SECTION 7 — BEFORE AND AFTER AN ERP
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Operational Impact
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Before and After an ERP
            </h2>
            <p className="text-neutral-400 text-base font-light">
              See the direct transformation when your enterprise replaces disconnected registers with an automated digital command hub.
            </p>
          </motion.div>

          <div className="space-y-4">
            {beforeAfterData.map((row, idx) => (
              <motion.div
                key={idx} variants={fadeUp}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 sm:p-6 rounded-2xl bg-[#090909] border border-white/[0.08] text-left"
              >
                <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/[0.05] border border-rose-500/20">
                  <X size={18} className="text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-mono text-rose-400 uppercase font-bold tracking-wider mb-1">Before ERP</div>
                    <p className="text-sm text-neutral-300 font-light">{row.before}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/[0.05] border border-emerald-500/20">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider mb-1">With Webflora ERP</div>
                    <p className="text-sm text-neutral-200 font-medium">{row.after}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 8 — ERP SOFTWARE DEVELOPMENT COMPANY IN PATNA
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/[0.05]">
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white/[0.04] to-transparent border border-white/[0.09] space-y-6 relative overflow-hidden text-left"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF3B00]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4 max-w-3xl relative">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Patna Engineering Team
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              ERP Software Development Company in Patna
            </h2>

            <p className="text-neutral-300 text-base leading-relaxed font-light">
              Standard commercial ERP packages often force businesses to reshape their operations to fit rigid software constraints. <strong className="text-white font-medium">Webflora Technologies</strong> is a Patna-based <Link href="/it-company-in-patna/software-development-company-in-patna" className="text-[#FF3B00] hover:underline font-medium">software development company</Link> that constructs custom ERP systems engineered directly around your operational flow—your approval tiers, godown logistics, pricing slabs, customized invoice prints, and management reports.
            </p>

            <p className="text-neutral-300 text-base leading-relaxed font-light">
              Our engineering team covers comprehensive business analysis, modern UI/UX design, full-stack web and mobile development, hardware integrations (barcode scanners, weighing scales, biometric machines), rigorous load testing, and on-site staff training right from our Patna headquarters. Built with a high-performance stack (<strong className="text-white font-mono">Next.js, Node.js, PostgreSQL/MongoDB</strong>) for enterprise data security and blistering speed.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> Next.js &amp; PostgreSQL/MongoDB Stack</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> WhatsApp Cloud API &amp; Tally Prime Sync</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> On-Premise / Private Cloud Hosting Options</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 9 — CUSTOM ERP VS READY-MADE ERP TABLE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Strategic Evaluation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Webflora Custom ERP vs. Ready-Made ERP
            </h2>
            <p className="text-neutral-400 text-base font-light">
              A transparent comparison to help you evaluate long-term software costs, data ownership, and adaptability.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="min-w-[700px] rounded-3xl border border-white/[0.08] overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]" style={{ background: "linear-gradient(90deg, rgba(255,59,0,0.08) 0%, rgba(255,255,255,0.02) 100%)" }}>
                    <th className="p-5 font-bold text-neutral-300 text-[11px] font-mono uppercase tracking-widest w-[25%]">Factor</th>
                    <th className="p-5 font-bold text-[#FF3B00] text-[11px] font-mono uppercase tracking-widest w-[40%] border-x border-[#FF3B00]/20 bg-[#FF3B00]/[0.04]">
                      <span className="flex items-center gap-2"><CheckCircle2 size={14} /> Webflora Custom ERP</span>
                    </th>
                    <th className="p-5 font-bold text-neutral-500 text-[11px] font-mono uppercase tracking-widest w-[35%]">Ready-Made ERP Packages</th>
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
          SECTION 10 — GST & COMPLIANCE SUPPORT
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              100% Tax Compliant
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              GST and Compliance Built In
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Built strictly according to Indian taxation and e-way bill mandates, removing monthly filing bottlenecks for your accounting staff.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {[
              { title: "GST-Ready Invoices", desc: "Automatic state-wise CGST, SGST, and IGST computations with reverse charge (RCM) support and HSN/SAC code autofill.", icon: Receipt },
              { title: "e-Way Bill Generation", desc: "Automate e-way bill numbers and QR codes directly from dispatch challans for goods shipments over ₹50,000 threshold.", icon: Truck },
              { title: "e-Invoicing Integration", desc: "Direct B2B e-invoice generation via authorized GSP APIs with IRN and signed QR codes printed on invoices.", icon: Shield },
              { title: "Accountant-Friendly Export", desc: "1-Click structured export to Tally Prime XML and Excel, ensuring seamless reconciliation with your chartered accountant.", icon: FileText },
            ].map((gst, gi) => {
              const GstIcon = gst.icon;
              return (
                <div key={gi} className="p-6 rounded-2xl bg-white/[0.025] border border-white/[0.08] space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FF3B00]/10 border border-[#FF3B00]/20 flex items-center justify-center text-[#FF3B00]">
                    <GstIcon size={20} />
                  </div>
                  <h3 className="text-base font-bold text-white">{gst.title}</h3>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">{gst.desc}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 11 — AREAS WE SERVE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Local Bihar Deployment
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Areas We Serve in Patna &amp; Across Bihar
            </h2>
            <p className="text-neutral-400 text-base font-light">
              We provide on-site discovery, implementation, and engineer visits across major industrial and commercial hubs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left">
            <div className="p-7 rounded-2xl bg-[#090909] border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2.5 text-orange-400 font-mono text-xs uppercase font-bold">
                <MapPin size={16} /> Patna Commercial &amp; Industrial Hubs
              </div>
              <h3 className="text-xl font-bold text-white">Patna Metropolitan Coverage</h3>
              <p className="text-sm text-neutral-300 font-light leading-relaxed">
                We work closely with retail and wholesale businesses along <strong className="text-white">Boring Road</strong> and <strong className="text-white">Kankarbagh</strong>, trading centers on <strong className="text-white">Bailey Road</strong> and <strong className="text-white">Danapur</strong>, corporate corporate offices in <strong className="text-white">Ramkrishna Nagar</strong>, and industrial manufacturing plants across <strong className="text-white">Patliputra Industrial Estate</strong>.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#090909] border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2.5 text-blue-400 font-mono text-xs uppercase font-bold">
                <Building2 size={16} /> Industrial Corridors &amp; Bihar Growth
              </div>
              <h3 className="text-xl font-bold text-white">Industrial Areas &amp; Key Cities</h3>
              <p className="text-sm text-neutral-300 font-light leading-relaxed">
                Beyond central Patna, our ERP software powers manufacturing and distribution hubs in <strong className="text-white">Bihta Industrial Area, Fatuha Industrial Estate, and Hajipur</strong>, as well as multi-branch enterprises across <strong className="text-white">Gaya, Muzaffarpur, Bhagalpur, Darbhanga, and Purnia</strong>.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 12 — HOW WE DELIVER YOUR ERP (5 STEPS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Structured Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              How We Deliver Your ERP in 5 Steps
            </h2>
            <p className="text-neutral-400 text-base font-light">
              From department mapping to clean data migration and hands-on staff training.
            </p>
          </motion.div>

          <div className="space-y-5 text-left">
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
          SECTION 13 — PRICING SECTION
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              ERP Software Pricing in Patna
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Clear, upfront deployment packages tailored to your modules and godowns. Zero recurring per-user software licenses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch text-left">
            {erpPricingConfig.plans.map((plan) => (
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
          <motion.div variants={fadeUp} className="mt-12 p-6 rounded-2xl bg-white/[0.025] border border-white/[0.07] max-w-4xl mx-auto flex items-start gap-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">{erpPricingConfig.workedExample.headline}</h4>
              <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1 leading-relaxed">
                {erpPricingConfig.workedExample.text}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 14 — VERIFIED CASE STUDIES
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Proven Delivery
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Verified Client Case Studies
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Real operational results engineered for manufacturing and hospitality enterprises in Bihar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {caseStudies.map((cs, idx) => (
              <motion.div
                key={idx} variants={fadeUp}
                className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.08] space-y-6 relative overflow-hidden"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                    <span className="text-[#FF3B00] font-bold">{cs.industry}</span>
                    <span>{cs.city}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{cs.client}</h3>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold block mb-1">Challenge:</span>
                    <p className="text-neutral-300 font-light leading-relaxed">{cs.challenge}</p>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold block mb-1">Solution Built:</span>
                    <p className="text-neutral-300 font-light leading-relaxed">{cs.solution}</p>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-1">Verifiable Outcome:</span>
                    <p className="text-neutral-200 font-medium leading-relaxed">{cs.result}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border-l-2 border-[#FF3B00] text-xs text-neutral-300 italic leading-relaxed">
                  &ldquo;{cs.quote}&rdquo;
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 15 — WHY CHOOSE WEBFLORA FOR ERP IN PATNA
      ══════════════════════════════════════════════════════════ */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              The Webflora Difference
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Why Choose Webflora for ERP in Patna?
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Engineered around the ground realities of Bihar businesses, not generic Silicon Valley templates.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              { title: "Patna-Based Engineering Team", desc: "Meet us at our office, collaborate in person, and get hands-on staff training and on-site support whenever needed.", icon: MapPin },
              { title: "Built for Indian Business Flow", desc: "GST, e-way bills, WhatsApp invoices, and Tally Prime exports are central to the core design, not bolted on.", icon: Receipt },
              { title: "No Recurring Per-User Tax", desc: "Scale from 5 to 50 billing clerks and godown managers without paying ballooning monthly subscription fees.", icon: Users },
              { title: "Phased Modular Delivery", desc: "Start small with Billing & Inventory today, and activate Production and CRM modules as your trade grows.", icon: Layers },
              { title: "Optional 100% IP Code Ownership", desc: "Enterprise projects come with complete source code handover and hosting freedom on your private cloud.", icon: Lock },
              { title: "200+ Projects Delivered Across Bihar", desc: "Proven track record delivering mission-critical digital systems for manufacturers, schools, and distributors.", icon: Shield },
            ].map((p, idx) => {
              const PIcon = p.icon;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className="p-7 rounded-2xl bg-[#0A0A0A] border border-white/[0.08] hover:border-[#FF3B00]/40 transition-all space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FF3B00]/10 border border-[#FF3B00]/20 flex items-center justify-center text-[#FF3B00]">
                    <PIcon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white">{p.title}</h3>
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
      <RelatedSoftwareSection currentSlug="/erp-software-in-patna" />

      {/* ══════════════════════════════════════════════════════════
          SECTION 16 — FREQUENTLY ASKED QUESTIONS (13 FAQS)
      ══════════════════════════════════════════════════════════ */}
      <section id="faq" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/[0.05]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-16 space-y-4">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-400 text-base font-light">
              Clear, transparent answers regarding ERP software development, data security, timelines, and costs in Patna.
            </p>
          </motion.div>

          <div className="space-y-3.5 text-left">
            {erpFaqData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <motion.div
                  key={idx} variants={fadeUp}
                  className="rounded-2xl bg-[#090909] border border-white/[0.08] overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-bold text-white">{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`text-[#FF3B00] shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 sm:p-6 pt-0 text-sm sm:text-base text-neutral-300 font-light leading-relaxed border-t border-white/[0.04]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 17 — LEAD CONSULTATION & DEMO BOOKING FORM
      ══════════════════════════════════════════════════════════ */}
      <section id="lead-form" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-white/[0.05]">
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="relative p-8 sm:p-14 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.1] overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF3B00]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto text-center space-y-4 mb-10">
            <span className="inline-block text-[#FF3B00] font-bold uppercase tracking-[0.25em] text-xs font-mono bg-[#FF3B00]/10 border border-[#FF3B00]/20 rounded-full px-4 py-1.5">
              Take Control of Operations
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Bring Your Stock, Billing &amp; Accounts into One System
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base font-light">
              Schedule a free 1-on-1 workflow demo with our Patna technical team. No sales pressure, just a practical operational review.
            </p>
          </div>

          <form onSubmit={handleLeadSubmit} className="max-w-xl mx-auto space-y-5 text-left">
            {/* Honeypot field */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div>
              <label htmlFor="erp-name" className="block text-xs font-mono uppercase text-neutral-300 font-bold mb-2">
                Your Name *
              </label>
              <input
                id="erp-name"
                type="text"
                required
                placeholder="e.g. Ramesh Agrawal"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-neutral-500 focus:border-[#FF3B00] focus:outline-none transition-colors text-sm"
              />
            </div>

            <div>
              <label htmlFor="erp-phone" className="block text-xs font-mono uppercase text-neutral-300 font-bold mb-2">
                Phone Number (WhatsApp) *
              </label>
              <input
                id="erp-phone"
                type="tel"
                required
                maxLength={10}
                placeholder="10-digit Indian Mobile Number"
                value={formData.phone}
                onChange={handlePhoneChange}
                className={`w-full px-4 py-3.5 rounded-xl bg-black/60 border text-white placeholder-neutral-500 focus:outline-none transition-colors text-sm ${
                  phoneError ? "border-rose-500" : "border-white/10 focus:border-[#FF3B00]"
                }`}
              />
              {phoneError && <p className="text-xs text-rose-400 mt-1.5 font-mono">{phoneError}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="erp-business" className="block text-xs font-mono uppercase text-neutral-300 font-bold mb-2">
                  Business Domain
                </label>
                <select
                  id="erp-business"
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-[#FF3B00] focus:outline-none transition-colors"
                >
                  <option value="Manufacturing & Production">Manufacturing &amp; Production</option>
                  <option value="Wholesale & Distribution">Wholesale &amp; Distribution</option>
                  <option value="Retail & Showrooms">Retail &amp; Showrooms</option>
                  <option value="Agro & Food Processing">Agro &amp; Food Processing</option>
                  <option value="Hospital & Healthcare">Hospital &amp; Healthcare</option>
                  <option value="School & College Campus">School &amp; College Campus</option>
                  <option value="Construction & Contractors">Construction &amp; Contractors</option>
                  <option value="Other Commercial Enterprise">Other Commercial Enterprise</option>
                </select>
              </div>

              <div>
                <label htmlFor="erp-users" className="block text-xs font-mono uppercase text-neutral-300 font-bold mb-2">
                  Number of Users
                </label>
                <select
                  id="erp-users"
                  value={formData.teamSize}
                  onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/10 text-white text-sm focus:border-[#FF3B00] focus:outline-none transition-colors"
                >
                  <option value="1 - 3 users (Starter)">1 - 3 users (Starter)</option>
                  <option value="5 - 15 users (Business)">5 - 15 users (Business)</option>
                  <option value="15 - 50 users (Growth)">15 - 50 users (Growth)</option>
                  <option value="50+ users (Enterprise)">50+ users (Enterprise)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="erp-message" className="block text-xs font-mono uppercase text-neutral-300 font-bold mb-2">
                Operational Notes / Specific Requirements
              </label>
              <textarea
                id="erp-message"
                rows={3}
                placeholder="Mention number of godowns, manufacturing workflow, or current software challenges..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white placeholder-neutral-500 focus:border-[#FF3B00] focus:outline-none transition-colors text-sm"
              />
            </div>

            {formErrorMessage && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
                {formErrorMessage}
              </p>
            )}

            {formStatus === "success" && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm flex items-center gap-2">
                <CheckCircle2 size={16} />
                <span>Thank you! Our Patna ERP engineering specialist will contact you within 2 hours.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus === "loading"}
              className="w-full py-4 bg-gradient-to-r from-[#FF3B00] via-orange-500 to-amber-500 hover:from-[#ff4e1a] text-white rounded-full font-bold text-sm tracking-wide transition-all shadow-[0_0_30px_rgba(255,59,0,0.4)] hover:scale-[1.02] cursor-pointer min-h-[50px] disabled:opacity-50"
            >
              {formStatus === "loading" ? "Submitting Inquiry..." : "Book Free Live ERP Demo"}
            </button>

            <div className="flex items-center justify-center gap-4 text-xs text-neutral-400 font-mono pt-2">
              <a href="tel:+918540814729" className="hover:text-white transition-colors flex items-center gap-1.5">
                <Phone size={13} className="text-[#FF3B00]" /> Call +91 85408 14729
              </a>
              <span>•</span>
              <a href="https://wa.me/918540814729" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5 text-emerald-400">
                <Icon icon="logos:whatsapp-icon" width={14} /> WhatsApp Direct
              </a>
            </div>
          </form>
        </motion.div>
      </section>

      {/* ── STICKY MOBILE BOTTOM BAR ── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-black/90 border-t border-white/10 backdrop-blur-xl sm:hidden flex items-center justify-between gap-2.5">
        <a
          href="tel:+918540814729"
          className="flex-1 py-3 px-3 rounded-xl bg-white/10 text-white font-bold text-xs flex items-center justify-center gap-2"
        >
          <Phone size={14} className="text-[#FF3B00]" /> Call Us
        </a>
        <button
          onClick={scrollToLeadForm}
          className="flex-1 py-3 px-3 rounded-xl bg-gradient-to-r from-[#FF3B00] to-orange-500 text-white font-bold text-xs flex items-center justify-center gap-2"
        >
          <Sparkles size={14} /> Book Demo
        </button>
      </div>

    </main>
  );
}
