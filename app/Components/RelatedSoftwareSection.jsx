"use client";

import React from "react";
import Link from "next/link";
import {
  Receipt,
  Users,
  Server,
  GraduationCap,
  MessageSquare,
  FlaskConical,
  Clock,
  PhoneCall,
  Heart,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

export const allSoftwareProducts = [
  {
    id: "billing",
    title: "GST Billing & POS",
    slug: "/billing-software-in-patna",
    desc: "High-speed 0.8s counter billing, thermal invoice printing, party ledger & instant WhatsApp tax bills.",
    icon: Receipt,
    badge: "RETAIL & WHOLESALE",
    accent: "text-amber-400",
    iconBg: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    badgeBg: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    glowBorder: "hover:border-amber-500/50 hover:shadow-[0_0_35px_rgba(245,158,11,0.15)]",
    features: ["Thermal 3\" POS", "1-Click GSTR-1", "Offline Billing"],
  },
  {
    id: "crm",
    title: "Sales & Lead CRM",
    slug: "/crm-software-in-patna",
    desc: "Visual multi-stage sales pipeline, telecaller call logs, automated WhatsApp follow-ups & lead deduplication.",
    icon: Users,
    badge: "LEADS & CONVERSIONS",
    accent: "text-cyan-400",
    iconBg: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    badgeBg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    glowBorder: "hover:border-cyan-500/50 hover:shadow-[0_0_35px_rgba(6,182,212,0.15)]",
    features: ["Kanban Pipeline", "Meta Ads Sync", "Telecaller Tracking"],
  },
  {
    id: "erp",
    title: "Enterprise ERP",
    slug: "/erp-software-in-patna",
    desc: "Centralized multi-godown stock management, manufacturing BOM, production schedules & GST accounting.",
    icon: Server,
    badge: "ENTERPRISE & TRADE",
    accent: "text-indigo-400",
    iconBg: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
    badgeBg: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
    glowBorder: "hover:border-indigo-500/50 hover:shadow-[0_0_35px_rgba(99,102,241,0.15)]",
    features: ["Multi-Godown Stock", "Production BOM", "Tally Bridge"],
  },
  {
    id: "hrms",
    title: "HRMS & Payroll",
    slug: "/hrms-software-in-patna",
    desc: "Biometric eSSL machine sync, GPS geofenced punches, leave workflows & Bihar PF/ESI payroll calculations.",
    icon: Users,
    badge: "HR & PAYROLL",
    accent: "text-emerald-400",
    iconBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    badgeBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    glowBorder: "hover:border-emerald-500/50 hover:shadow-[0_0_35px_rgba(16,185,129,0.15)]",
    features: ["Biometric Sync", "1-Click Payslips", "PF / ESI Compliance"],
  },
  {
    id: "school",
    title: "School & Coaching ERP",
    slug: "/school-erp-software-in-patna",
    desc: "Online student admissions, UPI fee collection, automated WhatsApp due alerts, attendance & parent app.",
    icon: GraduationCap,
    badge: "EDUCATION SUITE",
    accent: "text-sky-400",
    iconBg: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    badgeBg: "bg-sky-500/10 text-sky-300 border-sky-500/20",
    glowBorder: "hover:border-sky-500/50 hover:shadow-[0_0_35px_rgba(14,165,233,0.15)]",
    features: ["Fee Collection", "Parent Mobile App", "Report Cards"],
  },
  {
    id: "whatsapp",
    title: "WhatsApp Automation",
    slug: "/whatsapp-automation-company-in-patna",
    desc: "Official Meta WhatsApp Cloud API, 24/7 AI chatbot flows, verified green tick & multi-agent shared inbox.",
    icon: MessageSquare,
    badge: "OFFICIAL META API",
    accent: "text-green-400",
    iconBg: "bg-green-500/15 text-green-400 border-green-500/30",
    badgeBg: "bg-green-500/10 text-green-300 border-green-500/20",
    glowBorder: "hover:border-green-500/50 hover:shadow-[0_0_35px_rgba(34,197,94,0.15)]",
    features: ["Zero Ban Risk", "24/7 Auto-Reply", "Shared Team Inbox"],
  },
  {
    id: "pharmacy",
    title: "Pharmacy & Lab Software",
    slug: "/pharmacy-and-lab-software-in-patna",
    desc: "FEFO medicine batch expiry tracking, barcode medicine billing & pathology LIS with instant WhatsApp reports.",
    icon: FlaskConical,
    badge: "HEALTHCARE & LIS",
    accent: "text-rose-400",
    iconBg: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    badgeBg: "bg-rose-500/10 text-rose-300 border-rose-500/20",
    glowBorder: "hover:border-rose-500/50 hover:shadow-[0_0_35px_rgba(244,63,94,0.15)]",
    features: ["Batch Expiry Alerts", "Pathology LIS", "WhatsApp Reports"],
  },
  {
    id: "attendance",
    title: "Attendance Management",
    slug: "/attendance-management-software",
    desc: "AI facial recognition, dynamic anti-spoof QR, GPS perimeter check-ins & direct salary ledger calculation.",
    icon: Clock,
    badge: "BIOMETRIC & AI",
    accent: "text-yellow-400",
    iconBg: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    badgeBg: "bg-yellow-500/10 text-yellow-300 border-yellow-500/20",
    glowBorder: "hover:border-yellow-500/50 hover:shadow-[0_0_35px_rgba(234,179,8,0.15)]",
    features: ["Face Recognition", "GPS Geofence", "Overtime Auto-Calc"],
  },
  {
    id: "ehr",
    title: "Hospital & Clinic EHR",
    slug: "/electronic-health-records-software",
    desc: "HIPAA-grade digital patient charts, doctor prescription builder, OPD queue management & IPD bed allocation.",
    icon: Heart,
    badge: "CLINICAL EMR",
    accent: "text-red-400",
    iconBg: "bg-red-500/15 text-red-400 border-red-500/30",
    badgeBg: "bg-red-500/10 text-red-300 border-red-500/20",
    glowBorder: "hover:border-red-500/50 hover:shadow-[0_0_35px_rgba(239,68,68,0.15)]",
    features: ["OPD / IPD Booking", "Digital Rx Pad", "Patient History"],
  },
  {
    id: "ai-calling",
    title: "AI Calling Agent",
    slug: "/ai-calling-agent",
    desc: "Human-like Hindi & English voice bots for automated lead qualification, payment reminders & customer surveys.",
    icon: PhoneCall,
    badge: "VOICE AI ENGINE",
    accent: "text-purple-400",
    iconBg: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    badgeBg: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    glowBorder: "hover:border-purple-500/50 hover:shadow-[0_0_35px_rgba(168,85,247,0.15)]",
    features: ["Natural Hindi Speech", "CRM Auto-Sync", "Instant Follow-Up"],
  },
];

export default function RelatedSoftwareSection({ currentSlug = "" }) {
  const filteredProducts = allSoftwareProducts.filter((p) => p.slug !== currentSlug);

  return (
    <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08]">
      {/* Radiant ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FF3B00]/[0.03] blur-[150px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/[0.04] text-neutral-300 border border-white/10 shadow-sm">
          <Sparkles size={13} className="text-[#FF3B00]" />
          <span>Webflora Enterprise Product Suite</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
          Integrated Business Software Built in Patna
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
          Every Webflora module is built with unified APIs, shared database sync, and instant WhatsApp integration to power Bihar’s modern enterprises.
        </p>
      </div>

      {/* Software Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProducts.slice(0, 6).map((item) => {
          const IconComponent = item.icon;
          return (
            <Link
              key={item.id}
              href={item.slug}
              className={`group relative flex flex-col justify-between p-6 rounded-3xl bg-gradient-to-b from-[#141414] via-[#0E0E0E] to-[#090909] border border-white/[0.09] transition-all duration-300 transform hover:-translate-y-1 text-left ${item.glowBorder} overflow-hidden`}
            >
              {/* Subtle top edge glow */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:via-[#FF3B00]/60 transition-colors duration-300" />

              <div className="space-y-4">
                {/* Top Row: Icon + Category Badge */}
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 group-hover:scale-105 shadow-md ${item.iconBg}`}
                  >
                    <IconComponent size={22} />
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-full border ${item.badgeBg}`}
                  >
                    {item.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-white transition-colors flex items-center justify-between">
                    <span>{item.title}</span>
                    <ArrowRight
                      size={16}
                      className="text-neutral-500 group-hover:text-[#FF3B00] group-hover:translate-x-1 transition-all shrink-0"
                    />
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Micro Feature Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06] group-hover:border-white/10 transition-colors"
                    >
                      <CheckCircle2 size={10} className="text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Interactive CTA Bar */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold">
                <span className="text-neutral-400 group-hover:text-neutral-200 transition-colors">
                  Explore Software Details
                </span>
                <span className="inline-flex items-center gap-1 text-[#FF3B00] group-hover:underline">
                  <span>View Specs</span>
                  <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Conversion Banner for Custom Development */}
      <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#141414] via-[#0E0E0E] to-[#16100E] border border-white/10 hover:border-[#FF3B00]/30 transition-all shadow-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#FF3B00] uppercase tracking-wider">
              <ShieldCheck size={14} />
              <span>Full Source Code Ownership • Patna On-Site Support</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Need a custom multi-branch ERP or proprietary software solution?
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm font-light">
              We design, build, and deploy tailor-made web & mobile enterprise platforms built from scratch for Bihar’s business requirements.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/it-company-in-patna/software-development-company-in-patna"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FF3B00] hover:bg-[#e03400] text-white text-xs sm:text-sm font-bold text-center transition shadow-[0_0_20px_rgba(255,59,0,0.35)]"
            >
              Custom Software Development in Patna →
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-semibold text-center transition"
            >
              Talk to Our Patna Engineers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
