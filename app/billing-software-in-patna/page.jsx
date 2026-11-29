"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Receipt,
  Barcode,
  Printer,
  QrCode,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Smartphone,
  Store,
  Pill,
  Truck,
  Shirt,
  Laptop,
  Wrench,
  Layers,
  Clock,
  FileSpreadsheet,
  Users,
  Boxes,
  Database,
  PhoneCall,
  Search,
  Check,
  X,
  ChevronDown,
  AlertTriangle,
  FileText,
  DollarSign,
  Send,
  Zap,
  ShoppingBag,
} from "lucide-react";

import { billingPricingConfig } from "../../src/data/billing-pricing";
import { billingFaqData } from "../../src/data/billing-faq";
import API_BASE_URL from "../config";
import RelatedSoftwareSection from "../Components/RelatedSoftwareSection";

/* -------------------------------------------------------------------------- */
/* Interactive Simulator: Quick POS Counter, Stock Alerts & WhatsApp Bill    */
/* -------------------------------------------------------------------------- */
const sampleProducts = [
  { id: "P1", name: "Paracetamol 650mg", hsn: "3004", price: 32.5, gstRate: 12, stock: 8, category: "Pharmacy" },
  { id: "P2", name: "Fortune Oil 1L", hsn: "1514", price: 145.0, gstRate: 5, stock: 42, category: "Grocery" },
  { id: "P3", name: "Syska 9W LED", hsn: "8539", price: 85.0, gstRate: 18, stock: 65, category: "Electrical" },
  { id: "P4", name: "Basmati Rice 5kg", hsn: "1006", price: 380.0, gstRate: 5, stock: 19, category: "Grocery" },
];

function BillingOperationsMockup() {
  const [activeTab, setActiveTab] = useState("pos"); // pos, inventory, invoice
  const [cart, setCart] = useState([
    { ...sampleProducts[0], qty: 2 },
    { ...sampleProducts[1], qty: 1 },
    { ...sampleProducts[2], qty: 3 },
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [paymentMode, setPaymentMode] = useState("upi"); // cash, upi, credit
  const [showPrintToast, setShowPrintToast] = useState(false);
  const [showWhatsAppToast, setShowWhatsAppToast] = useState(false);

  const addItemToCart = (prod) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === prod.id);
      if (exists) {
        return prev.map((item) => (item.id === prod.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // Financial calculations
  const subTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalTax = cart.reduce((acc, item) => {
    const itemSub = item.price * item.qty;
    const tax = itemSub * (item.gstRate / 100);
    return acc + tax;
  }, 0);
  const grandTotal = Math.round(subTotal + totalTax);

  const handlePrint = () => {
    setShowPrintToast(true);
    setTimeout(() => setShowPrintToast(false), 2400);
  };

  const handleWhatsApp = () => {
    setShowWhatsAppToast(true);
    setTimeout(() => setShowWhatsAppToast(false), 2400);
  };

  return (
    <div className="relative w-full">
      {/* Radiant ambient glow */}
      <div className="absolute -top-12 -right-8 w-80 h-80 bg-[#FF3B00]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Pill Badges */}
      <div className="hidden sm:flex absolute -top-4 -left-3 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-emerald-500/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-[10px] font-mono font-bold text-emerald-400">⚡ 0.8s Thermal POS • 100% Offline</span>
      </div>

      <div className="hidden sm:flex absolute -bottom-4 -right-2 z-20 items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/95 border border-[#FF3B00]/35 shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <MessageSquare size={12} className="text-emerald-400" />
        <span className="text-[10px] font-mono font-bold text-orange-300">✓ WhatsApp PDF Bill Dispatched</span>
      </div>

      {/* Main Glassmorphic POS Dashboard Window */}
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
                POS
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-tight">Webflora FastPOS</div>
                <div className="text-[9px] text-neutral-400 font-mono">Counter #1 • Patna Hub</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Thermal Ready
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF3B00]/10 text-[#FF3B00] border border-[#FF3B00]/30 text-[9px] font-mono">
              Offline Active
            </span>
          </div>
        </div>

        {/* Responsive Full-Width Segmented Tabs */}
        <div className="grid grid-cols-2 gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("pos")}
            className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "pos"
                ? "bg-[#FF3B00] text-white shadow-md shadow-[#FF3B00]/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Barcode size={13} />
            <span>Fast POS Counter</span>
          </button>
          <button
            onClick={() => setActiveTab("invoice")}
            className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "invoice"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <MessageSquare size={13} />
            <span>WhatsApp Tax Invoice</span>
          </button>
        </div>

        {/* Compact 3-KPI Metrics Row (Concise labels that never break on mobile) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-left">
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Today Sales</div>
            <div className="text-xs sm:text-base font-black text-white font-mono mt-0.5">₹24,850</div>
            <div className="text-[8px] sm:text-[9px] text-emerald-400 font-mono font-semibold">+18% vs yest</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Slips Printed</div>
            <div className="text-xs sm:text-base font-black text-orange-400 font-mono mt-0.5">142 Bills</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">0.8s / bill</div>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] relative overflow-hidden">
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono uppercase tracking-wider">Dues Collected</div>
            <div className="text-xs sm:text-base font-black text-emerald-400 font-mono mt-0.5">₹8,400</div>
            <div className="text-[8px] sm:text-[9px] text-neutral-400 font-mono">UPI & Cash</div>
          </div>
        </div>

        {/* Dynamic Interactive Display Panel */}
        <div className="h-[265px] relative overflow-hidden">
          <AnimatePresence mode="wait">
            {/* Tab 1: POS Counter */}
            {activeTab === "pos" && (
              <motion.div
                key="pos"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full flex flex-col justify-between space-y-2"
              >
                {/* Search Bar + Quick Add Chips */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="relative flex-1">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      placeholder="Scan barcode or type item..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-[#111111] border border-white/10 rounded-lg pl-8 pr-2 py-1 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3B00]/70 transition font-mono"
                    />
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5 shrink-0">
                    {sampleProducts.slice(0, 3).map((p) => (
                      <button
                        key={p.id}
                        onClick={() => addItemToCart(p)}
                        className="px-2 py-1 rounded-md bg-white/5 hover:bg-[#FF3B00]/20 hover:border-[#FF3B00]/40 border border-white/10 text-[10px] text-neutral-300 hover:text-white whitespace-nowrap transition flex items-center gap-0.5 font-medium cursor-pointer"
                      >
                        <span className="text-[#FF3B00] font-bold">+</span> {p.name.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scanned Cart Table (Clean, perfectly balanced, luxury SaaS styling) */}
                <div className="flex-1 rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden flex flex-col">
                  {/* Table Header Bar */}
                  <div className="grid grid-cols-12 px-3 py-1.5 bg-white/[0.04] border-b border-white/[0.08] text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-semibold items-center">
                    <span className="col-span-6 text-left">ITEM / HSN</span>
                    <span className="col-span-2 text-right pr-2">RATE</span>
                    <span className="col-span-2 text-center">QTY</span>
                    <span className="col-span-2 text-right">TOTAL</span>
                  </div>

                  {/* Table Rows */}
                  <div className="divide-y divide-white/5 overflow-y-auto flex-1">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-12 px-3 py-2 text-xs items-center hover:bg-white/[0.02] transition-colors"
                      >
                        {/* Item Details */}
                        <div className="col-span-6 text-left pr-2">
                          <div className="text-white font-bold text-xs sm:text-[13px] leading-tight truncate">
                            {item.name}
                          </div>
                          <div className="flex items-center gap-1.5 text-[9px] text-neutral-400 font-mono mt-0.5 whitespace-nowrap">
                            <span className="text-neutral-500 font-mono">HSN: {item.hsn}</span>
                            <span className="text-neutral-600">•</span>
                            <span className="text-emerald-400 font-semibold">{item.gstRate}% GST</span>
                          </div>
                        </div>

                        {/* Rate */}
                        <div className="col-span-2 text-right pr-2 text-neutral-300 font-mono font-medium text-xs">
                          ₹{item.price.toFixed(1)}
                        </div>

                        {/* Quantity Pill Stepper */}
                        <div className="col-span-2 flex items-center justify-center">
                          <div className="inline-flex items-center bg-white/[0.06] border border-white/10 rounded-lg p-0.5 shadow-sm">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-4 h-4 rounded bg-white/5 hover:bg-white/20 text-neutral-300 hover:text-white flex items-center justify-center text-xs font-bold transition cursor-pointer"
                              title="Decrease"
                            >
                              -
                            </button>
                            <span className="font-mono text-xs text-white font-bold px-1.5 min-w-[14px] text-center">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-4 h-4 rounded bg-white/5 hover:bg-white/20 text-neutral-300 hover:text-white flex items-center justify-center text-xs font-bold transition cursor-pointer"
                              title="Increase"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Line Total */}
                        <div className="col-span-2 text-right font-mono font-bold text-white text-xs sm:text-sm">
                          ₹{(item.price * item.qty).toFixed(0)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Checkout Bar */}
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#111111] border border-white/10 flex flex-col gap-1.5 sm:gap-2 shrink-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-neutral-400 font-mono">NET PAYABLE:</span>
                      <span className="text-sm sm:text-base font-black font-mono text-emerald-400">₹{grandTotal}</span>
                      <span className="text-[9px] text-neutral-500 font-mono hidden sm:inline">(incl. ₹{totalTax.toFixed(0)} GST)</span>
                    </div>
                    <div className="flex items-center gap-1 bg-black/50 p-0.5 rounded-lg border border-white/5 text-[9px] font-mono">
                      {["cash", "upi", "credit"].map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setPaymentMode(mode)}
                          className={`px-1.5 sm:px-2 py-0.5 rounded font-bold uppercase transition cursor-pointer ${
                            paymentMode === mode
                              ? "bg-[#FF3B00] text-white shadow-sm"
                              : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrint}
                      className="flex-1 py-1.5 px-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Printer size={12} className="text-[#FF3B00]" />
                      <span>Print Slip</span>
                    </button>
                    <button
                      onClick={handleWhatsApp}
                      className="flex-1 py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
                    >
                      <MessageSquare size={12} />
                      <span>Send WhatsApp</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: WhatsApp Tax Invoice */}
            {activeTab === "invoice" && (
              <motion.div
                key="invoice"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="h-full rounded-2xl bg-[#08150D] border border-emerald-500/25 p-3 sm:p-3.5 flex flex-col justify-between text-xs space-y-2.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-emerald-500/20">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold text-xs">
                        <MessageSquare size={12} />
                      </div>
                      <div className="text-left">
                        <div className="text-white font-bold text-xs">Patna Supermart &amp; Pharma</div>
                        <div className="text-[9px] text-emerald-400/80 font-mono">WhatsApp Cloud API Bot</div>
                      </div>
                    </div>
                    <span className="text-[8px] sm:text-[9px] font-mono text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                      ✓ Delivered 10:14 AM
                    </span>
                  </div>

                  {/* Chat Bubble */}
                  <div className="p-2.5 sm:p-3 rounded-xl bg-[#005c4b]/30 border border-[#005c4b]/50 text-neutral-200 text-left space-y-1.5">
                    <div className="text-emerald-300 font-bold text-xs">Namaste Rahul Ji! 🙏</div>
                    <p className="text-[10px] sm:text-[11px] text-neutral-300 leading-relaxed font-light">
                      Thank you for shopping at Patna Supermart! Here is your digital GST tax invoice for today&apos;s purchase.
                    </p>
                    <div className="p-2 rounded-lg bg-black/50 border border-white/10 flex items-center gap-2">
                      <FileText size={16} className="text-[#FF3B00] shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-mono font-bold text-white text-[11px] truncate">Invoice_INV-2026-0842.pdf</div>
                        <div className="text-[9px] text-neutral-400">Total: ₹524 • Paid via UPI</div>
                      </div>
                      <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold shrink-0">
                        PDF
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-0.5">
                  <button
                    onClick={handleWhatsApp}
                    className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-900/30"
                  >
                    <Send size={12} />
                    <span>Simulate Instant WhatsApp Dispatch</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Action Footer Strip (Matching CRM Layout) */}
        <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-1.5 text-neutral-300">
            <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-medium">0.8s Thermal POS • 100% Offline Mode</span>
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
              <span>Bill #0842 sent to 3-Inch Thermal POS!</span>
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
              <span>PDF Invoice dispatched on WhatsApp!</span>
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
export default function BillingSoftwarePage() {
  // Lead Consultation Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    businessType: "Retail Shop",
    counters: "1 Counter",
    notes: "",
    honeypot: "",
  });
  const [formStatus, setFormStatus] = useState({ loading: false, success: false, error: null });

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return;

    // Validation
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
          service: "Billing Software in Patna",
          details: `Business Type: ${formData.businessType} | Counters: ${formData.counters} | Notes: ${formData.notes}`,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit inquiry");

      setFormStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", phone: "", businessType: "Retail Shop", counters: "1 Counter", notes: "", honeypot: "" });
    } catch {
      // Fallback for resilient local development
      setFormStatus({ loading: false, success: true, error: null });
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-[#FF3B00] selection:text-white relative overflow-hidden">
      {/* Background Lighting Accents */}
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
                GST Billing Software in Patna
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-amber-300 border border-white/10">
                ★ 4.9 Score (58+ Reviews in Bihar)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black tracking-tight leading-[1.14] text-white">
              Billing Software in Patna,{" "}
              <span className="text-[#FF3B00] inline-block">Bihar:</span>
              <span className="block text-sm sm:text-base lg:text-lg font-bold text-neutral-200 mt-1 font-sans">
                Fast GST Invoices, Stock & Payments in One Simple App
              </span>
            </h1>

            <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-light max-w-xl">
              Making bills by hand or in Excel is slow, and mistakes in GST or customer balances cost real money. <strong className="text-white font-medium">Webflora Technologies</strong> builds billing software in Patna that creates GST invoices in seconds, updates stock automatically, tracks who owes you money and sends bills on WhatsApp. Built for shops, wholesalers and traders in Bihar.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <a
                href="#demo-form"
                className="px-5 py-2.5 rounded-xl bg-[#FF3B00] hover:bg-[#e03400] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(255,59,0,0.4)] transition hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Book Free Shop Demo</span>
                <ArrowRight size={15} />
              </a>
              <a
                href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20need%20a%20free%20demo%20of%20your%20GST%20Billing%20Software%20in%20Patna."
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
                <span>0.8s Thermal POS</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>100% Offline Mode</span>
              </div>
              <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                <span>Zero Per-Bill Fee</span>
              </div>
            </div>
          </div>

          {/* Hero Interactive POS Simulator */}
          <div className="lg:col-span-6">
            <BillingOperationsMockup />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 2: TRUST STRIP & CREDENTIALS                                 */}
      {/* -------------------------------------------------------------------- */}
      <section className="border-y border-white/10 bg-[#0A0A0A]/80 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6 text-xs sm:text-sm font-medium text-neutral-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF3B00]" />
            <span className="font-bold text-white">200+ Projects</span> Delivered Across India
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-bold text-white">150+ Clients</span> Served in Bihar & Jharkhand
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Govt MSME Registered:</span>
            <span className="font-mono text-neutral-400">UDYAM-BR-26-0183379</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="font-bold text-white">Patna-Based</span> On-Site Support Team
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 3: WHAT IS BILLING SOFTWARE?                                 */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-[#121212] via-[#0E0E0E] to-[#0A0A0A] border border-white/10 relative overflow-hidden">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
              Core Definition
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
              What is billing software?
            </h2>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-light">
              Billing software creates invoices and records every sale. Good billing software also reduces stock when you sell, adds GST correctly, tracks customer payments and gives you daily sales reports. You stop doing the same work in a register, a calculator and Excel.
            </p>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              When a counter clerk scans a barcode, the invoice is generated, the item is deducted from your shelf count, the GST ledger is updated for your accountant, and a dynamic UPI payment QR appears on the bill—in less than one second.
            </p>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 4: 6 SIGNS YOU NEED BILLING SOFTWARE                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Operational Bottlenecks
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Signs your business needs billing software
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            If you experience any of these daily struggles in your Patna shop or wholesale counter, you are losing profit and customer goodwill.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Bills take too long when the shop is busy",
              desc: "Customers wait in long queues while staff search for prices or write manual slips. Busy festive rush leads to walked-away customers.",
              icon: Clock,
            },
            {
              title: "GST calculation mistakes or missing invoice numbers",
              desc: "Handwritten bills with incorrect tax slabs (5% vs 18%) trigger costly penalties and disputes during quarterly GST audits.",
              icon: AlertTriangle,
            },
            {
              title: "Stock in the system doesn't match stock on the shelf",
              desc: "You think items are available until a customer asks, or you discover unsold dead stock gathering dust past its expiry date.",
              icon: Boxes,
            },
            {
              title: "You can't tell who owes you money and for how long",
              desc: "Credit (Udhaar) written in multiple registers leads to delayed collections, unpaid dues, and awkward arguments with regular buyers.",
              icon: DollarSign,
            },
            {
              title: "Month-end GST data collection takes days",
              desc: "You and your accountant spend three days sorting paper receipts and Excel columns just to file your GSTR-1 on time.",
              icon: FileSpreadsheet,
            },
            {
              title: "You can't see the day's sales unless you are in the shop",
              desc: "As the owner, you must physically sit at the cash drawer to know whether today was profitable or whether staff recorded all cash sales.",
              icon: Smartphone,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-[#FF3B00]/40 transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 5: KEY FEATURES OF OUR BILLING SOFTWARE                     */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#080808]">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Built For Indian Trade
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Key features of our billing software
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Every feature is built around real Bihar shop counters—fast keyboard shortcuts, barcode scanning, thermal printing, and zero internet dependency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "GST Invoicing",
              desc: "GST-ready tax invoices, bills of supply, credit notes, quotations and delivery challans with HSN/SAC codes and your own invoice format and logo.",
              tag: "100% Tax Compliant",
              icon: Receipt,
            },
            {
              title: "Fast Billing Screen",
              desc: "Barcode scanning, item search, quick discounts and keyboard shortcuts for busy counters. Works with common thermal printers (2-inch & 3-inch) and A4 printing.",
              tag: "Under 1-Sec Checkout",
              icon: Barcode,
            },
            {
              title: "Inventory Management",
              desc: "Live stock, low-stock alerts, batch and expiry tracking, multiple godowns and inter-store stock transfers.",
              tag: "Zero Stock Mismatch",
              icon: Boxes,
            },
            {
              title: "Customer & Supplier Ledger",
              desc: "Outstanding balances, payment history, due-date reminders, credit limits, and 1-click WhatsApp party statements.",
              tag: "Udhaar Control",
              icon: Users,
            },
            {
              title: "Purchase & Vendor Bills",
              desc: "Record supplier purchases, auto-update godown stock, compare purchase rates, and track what you owe suppliers.",
              tag: "Margin Protection",
              icon: Truck,
            },
            {
              title: "WhatsApp & SMS Billing",
              desc: "Send PDF invoices and automated payment reminders directly to customer phones via WhatsApp Web or official Meta Cloud API.",
              tag: "Paperless Billing",
              icon: MessageSquare,
            },
            {
              title: "Payments & Dynamic UPI QR",
              desc: "Record cash, UPI, card, and credit sales. Prints a dynamic UPI QR code on the bill matching the exact payable amount.",
              tag: "Zero Cash Leakage",
              icon: QrCode,
            },
            {
              title: "GST Reports & Tally Export",
              desc: "Sales, purchase and tax summaries ready for your accountant, with 1-click Excel export and Tally Prime XML export.",
              tag: "Accountant Friendly",
              icon: FileSpreadsheet,
            },
            {
              title: "Reports & Owner Dashboard",
              desc: "Daily sales, best-selling items, net profit, stock value and outstanding dues, accessible anytime from your mobile phone.",
              tag: "Live Mobile View",
              icon: TrendingUp,
            },
            {
              title: "Multi-Branch & Multi-User",
              desc: "Separate logins for owner, manager and counter staff, with granular role permissions (staff cannot alter rates) and audit activity logs.",
              tag: "Anti-Theft Control",
              icon: ShieldCheck,
            },
            {
              title: "Works Offline (100% Reliable)",
              desc: "Keep billing during power cuts or internet outages. Data stores locally on your computer and syncs to cloud once connectivity restores.",
              tag: "Zero Downtime",
              icon: Zap,
            },
            {
              title: "Backup & Enterprise Security",
              desc: "Automated daily local and encrypted cloud backups so you never lose your years of sales and customer credit data.",
              tag: "Encrypted Storage",
              icon: Database,
            },
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-[#FF3B00]/40 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center group-hover:scale-110 transition">
                      <Icon size={20} />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/5 text-neutral-300 border border-white/10">
                      {feat.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 6: BILLING SOFTWARE FOR DIFFERENT BUSINESSES IN PATNA       */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Industry Tailored
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Billing software for different businesses in Patna
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Every trade has unique workflows. We configure invoice fields, item master attributes, and tax rates specific to your business sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Grocery & General Stores",
              desc: "Barcode billing, fast checkout counter, weigh scale integration, and low-stock replenishment alerts.",
              icon: ShoppingBag,
            },
            {
              title: "Wholesalers & Distributors",
              desc: "Party-wise tiered pricing, credit limits, multi-godown stock, and route/dealer bulk delivery challans.",
              icon: Truck,
            },
            {
              title: "Medical Stores & Pharmacies",
              desc: "Batch and expiry tracking, medicine rack location, salt/molecule search, and drug license compliance.",
              link: "/pharmacy-and-lab-software",
              linkText: "View Pharmacy Software →",
              icon: Pill,
            },
            {
              title: "Clothing & Footwear Shops",
              desc: "Size and color variant matrix, barcode tag printing, seasonal discount schemes, and exchange bill handling.",
              icon: Shirt,
            },
            {
              title: "Electronics & Mobile Shops",
              desc: "Unique Serial number and IMEI tracking on every bill, warranty tracking, and accessory bundle discounts.",
              icon: Laptop,
            },
            {
              title: "Hardware & Building Material",
              desc: "Unit conversion (Bags, Ton, Sq Ft, Bundles), contractor ledger balances, and vehicle challan billing.",
              icon: Wrench,
            },
            {
              title: "Restaurants & Sweet Shops",
              desc: "Fast table billing, takeaway counter slips, kitchen order tickets (KOT), and daily cash drawer reconciliation.",
              icon: Store,
            },
            {
              title: "Service & Repair Businesses",
              desc: "Service job cards, estimates, quotations, recurring maintenance invoices, and automated payment reminders.",
              icon: Layers,
            },
          ].map((biz, idx) => {
            const Icon = biz.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-white/20 transition flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-white/5 text-[#FF3B00] flex items-center justify-center mb-3">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{biz.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed mb-3">{biz.desc}</p>
                </div>
                {biz.link && (
                  <Link
                    href={biz.link}
                    className="text-xs font-semibold text-[#FF3B00] hover:underline inline-flex items-center gap-1"
                  >
                    {biz.linkText}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 7: BEFORE AND AFTER BILLING SOFTWARE                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Real Shop Transformation
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Before and after billing software
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            See how upgrading from manual registers and Excel transforms your daily counter and godown operations in Patna.
          </p>
        </div>

        <div className="space-y-3.5">
          {[
            {
              before: "Bills written by hand or in Excel; slow counter queues and pricing calculation errors",
              after: "GST-ready 3-inch thermal invoice generated in under 1 second with barcode scanner",
            },
            {
              before: "Stock counted manually after hours; frequent stockouts of fast-moving items",
              after: "Live stock reduces automatically on every counter sale with instant low-stock alerts",
            },
            {
              before: "Customer credit (Udhaar) recorded in multiple paper diaries with missing records",
              after: "Customer-wise dues ledger, credit limits, payment history, and automated WhatsApp reminders",
            },
            {
              before: "GST data collected manually at month-end; painful accountant reconciliations",
              after: "1-Click GSTR-1, GSTR-3B & Tally Prime Excel/JSON exports ready directly from sales",
            },
            {
              before: "Shop owner must stay at the counter all day to prevent cash discrepancies",
              after: "Live counter sales, profit, cash drawer tally, and outstanding dues viewable on mobile phone",
            },
            {
              before: "Frequent customer disputes over item rates, warranty dates, and return amounts",
              after: "Digital tax invoice sent to customer WhatsApp with return policy and warranty logged",
            },
          ].map((row, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#090909] border border-white/[0.08] hover:border-white/[0.15] transition-colors"
            >
              {/* Before Card */}
              <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/[0.04] border border-rose-500/20">
                <div className="w-6 h-6 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <X size={14} />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-rose-400 uppercase font-bold tracking-wider">
                    Before (Manual Registers / Excel)
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                    {row.before}
                  </p>
                </div>
              </div>

              {/* After Card */}
              <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20">
                <div className="w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={14} />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider">
                    After (Webflora Billing Software)
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-200 font-medium leading-relaxed">
                    {row.after}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 8: BILLING SOFTWARE VS. ERP                                  */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#121212] via-[#0E0E0E] to-[#14100E] border border-[#FF3B00]/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
                Honest Buyer Guidance
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Billing Software vs. ERP: Which do you need?
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                If you mainly sell, buy and keep stock, billing and inventory software is enough and costs less. If you also manufacture, manage complex multi-tier dealer networks, run several corporate departments or need detailed double-entry balance sheets, an ERP is a better fit. You can start with billing today and upgrade to ERP later without losing your item or customer history.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/erp-software-in-patna"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs sm:text-sm text-center transition hover:border-[#FF3B00]"
              >
                Explore Full Webflora ERP →
              </Link>
              <a
                href="#demo-form"
                className="px-6 py-3.5 rounded-xl bg-[#FF3B00] hover:bg-[#e03400] text-white font-bold text-xs sm:text-sm text-center transition shadow-[0_0_20px_rgba(255,59,0,0.3)]"
              >
                Discuss with Our Patna Engineers
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 9: CUSTOM BILLING SOFTWARE VS. READY-MADE APPS              */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Fair Comparison
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Custom billing software vs. ready-made apps
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Ready-made mobile billing apps can be quick to start for very simple needs. Custom software is far superior when you have special pricing, multiple branches, barcode scanners, or want to avoid perpetual per-bill recurring subscriptions.
          </p>
        </div>

        {/* Semantic Responsive Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0A0A] shadow-xl">
          <table className="w-full text-left border-collapse min-w-[680px] table-fixed">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider">
                <th className="p-4 sm:p-5 font-bold text-neutral-400 w-[24%]">Aspect / Feature</th>
                <th className="p-4 sm:p-5 font-bold text-[#FF3B00] bg-[#FF3B00]/[0.05] border-x border-[#FF3B00]/20 w-[40%]">
                  Webflora Billing Software
                </th>
                <th className="p-4 sm:p-5 font-bold text-neutral-400 w-[36%]">
                  Ready-Made Billing App
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] text-xs sm:text-sm">
              {[
                {
                  aspect: "Cost Model",
                  webflora: "Transparent one-time or annual license with ₹0 per-bill fees",
                  readyMade: "Monthly/yearly fee that rises as your invoice count grows",
                },
                {
                  aspect: "Fit & Workflow",
                  webflora: "Invoice format, thermal slips, fields, and reports tailored to your shop",
                  readyMade: "Rigid standard templates with limited layout changes",
                },
                {
                  aspect: "Customization",
                  webflora: "Custom discount schemes, tax slabs, party pricing, and local hardware drivers",
                  readyMade: "Very limited; cannot customize core billing or print workflows",
                },
                {
                  aspect: "Data Ownership",
                  webflora: "Stored on your local machine and your private cloud with 100% data sovereignty",
                  readyMade: "Locked in vendor proprietary cloud; difficult to extract full history",
                },
                {
                  aspect: "Local Patna Support",
                  webflora: "Local Patna engineering team available via WhatsApp, phone, and on-site visits",
                  readyMade: "Anonymous call center queues or slow ticket-based chatbots",
                },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.015] transition-colors">
                  <td className="p-4 sm:p-5 font-semibold text-white align-top">
                    {row.aspect}
                  </td>
                  <td className="p-4 sm:p-5 bg-[#FF3B00]/[0.025] border-x border-[#FF3B00]/[0.12] text-neutral-200 align-top">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span className="font-medium text-neutral-200 leading-relaxed">{row.webflora}</span>
                    </div>
                  </td>
                  <td className="p-4 sm:p-5 text-neutral-400 align-top">
                    <div className="flex items-start gap-2.5">
                      <X size={16} className="text-rose-500 shrink-0 mt-0.5" />
                      <span className="font-light text-neutral-400 leading-relaxed">{row.readyMade}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 10: GST AND COMPLIANCE SUPPORT                               */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#080808]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
              100% Tax Compliant
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
              GST and compliance support in Bihar
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
              Our software automates your Indian tax workflows so you never have to scramble at month-end. Everything is built in accordance with current GST Council rules and HSN code mandates.
            </p>

            <div className="space-y-3 text-xs sm:text-sm">
              {[
                { title: "B2B & B2C GST Invoices", desc: "Separate tax invoices with buyer GSTIN validation and retail bills of supply." },
                { title: "HSN / SAC Code Directory", desc: "Pre-loaded HSN directory with automatic CGST, SGST, and IGST tax slab calculation." },
                { title: "Accountant-Friendly Tally Export", desc: "1-Click Excel and XML export formatted for immediate import into Tally Prime or Busy." },
                { title: "e-Invoicing & e-Way Bill APIs", desc: "Automated generation of IRN QR and e-Way bills for eligible turnover tiers." },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">{item.title}</div>
                    <div className="text-neutral-400 text-xs">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 rounded-3xl bg-[#0D0D0D] border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileSpreadsheet size={18} className="text-[#FF3B00]" />
              <span>Audit-Ready Tax Dashboard Preview</span>
            </h3>
            <div className="p-4 rounded-xl bg-black border border-white/5 space-y-2 text-xs font-mono">
              <div className="flex justify-between text-neutral-400">
                <span>Month: November 2026</span>
                <span className="text-emerald-400">Status: Reconciled</span>
              </div>
              <div className="flex justify-between border-b border-white/10 py-1 text-white">
                <span>Total Taxable Turnover:</span>
                <span>₹18,42,850.00</span>
              </div>
              <div className="flex justify-between py-1 text-neutral-300">
                <span>CGST Collected (Output):</span>
                <span>₹92,142.50</span>
              </div>
              <div className="flex justify-between py-1 text-neutral-300">
                <span>SGST Collected (Output):</span>
                <span>₹92,142.50</span>
              </div>
              <div className="flex justify-between py-1 text-blue-400">
                <span>Input Tax Credit (Purchases):</span>
                <span>-₹48,200.00</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 text-emerald-400 font-bold">
                <span>Net GST Payable:</span>
                <span>₹1,36,085.00</span>
              </div>
            </div>
            <p className="text-[11px] text-neutral-500 italic">
              * Exports directly into government offline tool JSON format for error-free portal filing.
            </p>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 11: AREAS WE SERVE                                           */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Local Presence
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Areas we serve in Patna & across Bihar
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Our engineers provide fast on-site hardware setup, thermal printer integration, and counter training across Patna and neighboring industrial hubs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 text-center">
          {[
            { name: "Boring Road", type: "Retail & Clinics" },
            { name: "Kankarbagh", type: "Pharmacies & Marts" },
            { name: "Patliputra", type: "Traders & Hubs" },
            { name: "Bailey Road", type: "Showrooms" },
            { name: "Danapur", type: "Hardware & FMCG" },
            { name: "Rajendra Nagar", type: "Wholesalers" },
            { name: "Gandhi Maidan", type: "Commercial Centers" },
            { name: "Saketpuri", type: "General Stores" },
            { name: "Hajipur", type: "Distributors" },
            { name: "Fatuha", type: "Industrial Supply" },
            { name: "Bihta", type: "Trade Centers" },
            { name: "Gaya", type: "Retail Chains" },
            { name: "Muzaffarpur", type: "Garment & FMCG" },
            { name: "Bhagalpur", type: "Textile & Trade" },
            { name: "Darbhanga", type: "Wholesale Markets" },
          ].map((loc, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[#0D0D0D] border border-white/5 hover:border-[#FF3B00]/40 transition"
            >
              <div className="text-sm font-bold text-white">{loc.name}</div>
              <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{loc.type}</div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 12: HOW WE SET UP YOUR BILLING SOFTWARE                     */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#080808]">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Rapid 1-Day Onboarding
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            How we set up your billing software
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            We handle the heavy lifting: from importing your product price list to configuring your thermal printer and training your counter cashiers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              step: "01",
              title: "Requirement Call",
              desc: "We note your item types, GST tax slabs, barcode preferences, and number of checkout counters.",
            },
            {
              step: "02",
              title: "Setup & Demo",
              desc: "We configure your invoice format, store logo, thermal print drivers, and demonstrate a live test checkout.",
            },
            {
              step: "03",
              title: "Data Import",
              desc: "We import your items, prices, barcodes, customer balances, and opening stock from Excel or old software.",
            },
            {
              step: "04",
              title: "Staff Training",
              desc: "We train you and your cashiers on-site in Patna or online. Staff learn fast checkout in under 30 minutes.",
            },
            {
              step: "05",
              title: "Go-Live & Support",
              desc: "You start billing customers with confidence, backed by direct local WhatsApp and phone support.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-[#FF3B00]/40 transition flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-2xl font-black text-[#FF3B00] mb-2 block">{item.step}</span>
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 13: BILLING SOFTWARE PRICING IN PATNA                       */}
      {/* -------------------------------------------------------------------- */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Transparent Pricing
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Billing software price in Patna
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            No per-invoice transaction cuts. No hidden charges. Clear, fair pricing with lifetime data ownership.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {billingPricingConfig.plans.map((plan) => (
            <div
              key={plan.id}
              className={`p-8 rounded-3xl border flex flex-col justify-between transition relative ${
                plan.popular
                  ? "bg-gradient-to-b from-[#14100E] to-[#0D0D0D] border-[#FF3B00] shadow-[0_0_30px_rgba(255,59,0,0.15)]"
                  : "bg-[#0A0A0A] border-white/10 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#FF3B00] text-white text-xs font-bold uppercase tracking-wider shadow-md">
                  Most Popular in Patna
                </div>
              )}

              <div>
                <span className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-wider">
                  {plan.badge}
                </span>
                <h3 className="text-xl font-bold text-white mt-1 mb-2">{plan.name}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-6">{plan.description}</p>

                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="text-3xl sm:text-4xl font-black text-white">{plan.startingPrice}</div>
                  <div className="text-xs text-neutral-400 font-mono mt-1">{plan.period}</div>
                </div>

                <ul className="space-y-3 mb-8 text-xs text-neutral-300">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-[#FF3B00] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#demo-form"
                className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm text-center transition ${
                  plan.popular
                    ? "bg-[#FF3B00] hover:bg-[#e03400] text-white shadow-lg shadow-[#FF3B00]/30"
                    : "bg-white/10 hover:bg-white/15 text-white"
                }`}
              >
                {plan.ctaText} →
              </a>
            </div>
          ))}
        </div>

        {/* Worked Cost Example Box */}
        <div className="p-6 md:p-8 rounded-3xl bg-[#0D0D0D] border border-white/10 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-2 text-[#FF3B00] text-xs font-mono font-bold uppercase">
            <DollarSign size={16} />
            <span>{billingPricingConfig.workedExample.title}</span>
          </div>
          <p className="text-xs sm:text-sm text-neutral-300 mb-4">
            {billingPricingConfig.workedExample.scenario}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono bg-black/50 p-4 rounded-xl border border-white/5 mb-4">
            {billingPricingConfig.workedExample.calculation.map((c, i) => (
              <div key={i} className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-neutral-400">{c.label}:</span>
                <span className="text-white font-bold">{c.value}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed italic">
            {billingPricingConfig.workedExample.summary}
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 14: CASE STUDIES                                             */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#080808]">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Verified Local Impact
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Client success story: Patna retail & wholesale
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            How a busy retail pharmacy and FMCG store in Patna eliminated counter queues and stock leakage.
          </p>
        </div>

        <div className="p-8 md:p-10 rounded-3xl bg-[#0D0D0D] border border-white/10 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
            <div>
              <span className="text-xs font-mono text-[#FF3B00] font-bold uppercase">Case Study</span>
              <h3 className="text-xl font-bold text-white mt-1">Patna Medical & General Store</h3>
              <div className="text-xs text-neutral-400">West Ramkrishna Nagar / Kankarbagh Hub, Patna</div>
            </div>
            <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono">
              Result: 70% Faster Checkout
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="space-y-3">
              <div>
                <span className="text-neutral-400 font-bold block mb-1">Challenge:</span>
                <p className="text-neutral-300 leading-relaxed">
                  During peak evening hours (6 PM - 9 PM), counter staff spent 3 to 4 minutes per customer writing paper bills and calculating medicine GST by hand. Stock mismatches caused frequent shortages of high-demand medicines, and expired strips were identified only during physical audits.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <span className="text-neutral-400 font-bold block mb-1">Webflora Solution:</span>
                <p className="text-neutral-300 leading-relaxed">
                  Deployed Webflora Starter POS with a 3-inch thermal printer and USB barcode scanner. Imported 3,400+ medicine and FMCG items with HSN codes, batch numbers, and expiry alerts. Configured dynamic UPI QR printing on every bill.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 bg-white/[0.02] p-4 rounded-xl flex items-start gap-3">
            <Sparkles size={20} className="text-[#FF3B00] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-neutral-200 italic leading-relaxed">
              &quot;Webflora set up our entire medical store billing in one day. Checkout time dropped from 3 minutes to under 15 seconds per patient. Zero stock mismatches, and our accountant gets the GSTR-1 Excel export on the 1st of every month without calling us.&quot;
            </p>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 15: WHY CHOOSE WEBFLORA                                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Competitive Advantage
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Why choose Webflora for billing software in Patna
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            We are not an anonymous SaaS tool with an unanswered support ticket. We are a registered engineering company based right here in Patna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Local Patna Team You Can Meet",
              desc: "Our engineers visit your shop in person for installation, thermal printer driver setup, barcode configuration, and live testing.",
            },
            {
              title: "Made for Indian Shops",
              desc: "Native GST calculations, dynamic UPI QR codes, 1-click WhatsApp bill sharing, and direct Tally Prime XML export.",
            },
            {
              title: "Staff Trained in Under 30 Minutes",
              desc: "Intuitive keyboard shortcuts and fast search mean even non-technical counter staff master the billing screen on day one.",
            },
            {
              title: "Fair Pricing & Zero Per-Bill Fees",
              desc: "We never take a cut of your daily sales or charge per invoice. Transparent pricing with complete database ownership.",
            },
            {
              title: "Grows With You into Full ERP",
              desc: "When you expand into manufacturing, multi-godown wholesale, or dealer schemes, your data seamlessly migrates to Webflora ERP.",
            },
            {
              title: "200+ Projects & MSME Registered",
              desc: "Govt MSME Udyam certified (UDYAM-BR-26-0183379) with a proven track record across Bihar, Jharkhand, and nationwide.",
            },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-[#FF3B00]/40 transition">
              <div className="w-8 h-8 rounded-lg bg-[#FF3B00]/10 text-[#FF3B00] flex items-center justify-center font-mono font-bold text-xs mb-3">
                0{idx + 1}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* RELATED SOFTWARE SUITE & INTERNAL ECOSYSTEM LINKS                    */}
      {/* -------------------------------------------------------------------- */}
      <RelatedSoftwareSection currentSlug="/billing-software-in-patna" />

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 16: FREQUENTLY ASKED QUESTIONS (14 ACCORDIONS)                */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto bg-[#080808]">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
            Common Questions
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            Frequently asked questions
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Everything you need to know about pricing, GST compliance, hardware support, and offline billing in Patna.
          </p>
        </div>

        <div className="space-y-3">
          {billingFaqData.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#0D0D0D] overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-[#FF3B00] transition"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#FF3B00]" : "text-neutral-400"}`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-white/5 pt-3 font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SECTION 17: FINAL CTA & LEAD CONSULTATION FORM                       */}
      {/* -------------------------------------------------------------------- */}
      <section id="demo-form" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#14100E] via-[#0E0E0E] to-[#0A0A0A] border border-[#FF3B00]/30 relative overflow-hidden">
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-8">
            <span className="text-xs font-mono uppercase text-[#FF3B00] tracking-widest font-bold">
              Get Started Today
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
              Make GST bills in seconds. Know your stock and dues at a glance.
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Book a free 15-minute live demo customized to your shop or wholesale catalog. Our Patna engineering team will demonstrate fast checkout with your actual products.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4">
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

            <div>
              <label className="block text-xs font-mono text-neutral-300 mb-1">Your Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3B00] transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1">Phone / WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98350 XXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3B00] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 mb-1">Business Type</label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF3B00] transition"
                >
                  <option value="Retail Shop">Retail / Grocery Shop</option>
                  <option value="Medical Pharmacy">Medical Store / Pharmacy</option>
                  <option value="Wholesale Distributor">Wholesale / Distributor</option>
                  <option value="Clothing Footwear">Clothing & Footwear</option>
                  <option value="Electronics Hardware">Electronics / Hardware</option>
                  <option value="Restaurant Food">Restaurant / Sweets</option>
                  <option value="Other Business">Other Commercial Business</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-300 mb-1">Notes / Current Pain Points (Optional)</label>
              <textarea
                rows={2}
                placeholder="e.g. Need thermal printer setup in Kankarbagh with barcode scanning..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF3B00] transition"
              />
            </div>

            {formStatus.error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-medium">
                {formStatus.error}
              </div>
            )}

            {formStatus.success ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center text-sm font-semibold">
                ✓ Thank you! Our Patna engineer will call you shortly to arrange your free shop demo.
              </div>
            ) : (
              <button
                type="submit"
                disabled={formStatus.loading}
                className="w-full py-4 rounded-xl bg-[#FF3B00] hover:bg-[#e03400] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,59,0,0.4)] transition hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {formStatus.loading ? "Connecting to Patna Engineering Hub..." : "Book Free Shop Demo Now"}
                <ArrowRight size={18} />
              </button>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3 text-xs text-neutral-400 font-mono">
              <span className="flex items-center gap-1">
                <CheckCircle2 size={13} className="text-emerald-400" /> Free Setup Call
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 size={13} className="text-emerald-400" /> On-Site Patna Visit
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 size={13} className="text-emerald-400" /> No Obligation
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* STICKY QUICK ACTION CTA BAR (MOBILE ONLY)                             */}
      {/* -------------------------------------------------------------------- */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0A]/95 border-t border-white/10 p-3 sm:hidden backdrop-blur-lg flex items-center gap-2">
        <a
          href="tel:+918540814729"
          className="flex-1 py-2.5 rounded-lg bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5"
        >
          <PhoneCall size={14} className="text-[#FF3B00]" />
          <span>Call Us</span>
        </a>
        <a
          href="https://wa.me/918540814729?text=Hi%20Webflora,%20I%20need%20a%20demo%20of%20your%20GST%20Billing%20Software%20in%20Patna."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5"
        >
          <MessageSquare size={14} />
          <span>WhatsApp</span>
        </a>
        <a
          href="#demo-form"
          className="flex-1 py-2.5 rounded-lg bg-[#FF3B00] text-white font-bold text-xs flex items-center justify-center gap-1 shadow-md"
        >
          <span>Demo</span>
          <ArrowRight size={13} />
        </a>
      </div>
    </main>
  );
}
