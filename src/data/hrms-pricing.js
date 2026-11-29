// src/data/hrms-pricing.js
// Configurable pricing plans for Webflora HRMS
// TODO: Set starting prices as per your current quote policy.

export const hrmsPricingConfig = {
  currency: "INR",
  currencySymbol: "₹",
  plans: [
    {
      id: "starter",
      name: "Starter HRMS",
      badge: "Small Teams & Institutes",
      // TODO: Set your starter starting price
      startingPrice: "Starting at ₹25,000",
      rawPrice: 25000,
      period: "one-time setup",
      description: "Ideal for growing offices, clinics, and coaching institutes up to 50 employees.",
      features: [
        "Up to 50 active employees",
        "QR Code & Mobile GPS Attendance",
        "Leave management & approval workflows",
        "Automated salary calculation & payslips",
        "Basic PF & ESI deduction reports",
        "WhatsApp punch notifications",
        "1-year server maintenance & updates"
      ],
      popular: false,
      ctaText: "Get Free Quote",
      ctaHref: "#lead-form"
    },
    {
      id: "business",
      name: "Business HRMS",
      badge: "Most Popular in Bihar",
      // TODO: Set your business starting price
      startingPrice: "Starting at ₹55,000",
      rawPrice: 55000,
      period: "one-time setup",
      description: "For established businesses, schools, and multi-shift factories up to 250 employees.",
      features: [
        "Up to 250 active employees",
        "Biometric (eSSL / ZKTeco) + Face scanning",
        "Multi-shift rotations & overtime calculator",
        "Full PF, ESI, TDS & PT statutory compliance",
        "Employee self-service (ESS) mobile portal",
        "Multi-branch management (Patna, Gaya, etc.)",
        "Tally Prime & accounting ledger export",
        "Priority WhatsApp & on-premise support"
      ],
      popular: true,
      ctaText: "Book Free Demo",
      ctaHref: "#lead-form"
    },
    {
      id: "enterprise",
      name: "Custom Enterprise",
      badge: "Full Source Code",
      // TODO: Set your enterprise starting price
      startingPrice: "Custom Quote",
      rawPrice: 120000,
      period: "complete handover",
      description: "Bespoke HRMS architecture with 100% source code ownership and zero monthly user fees.",
      features: [
        "Unlimited employees & branches",
        "AI CCTV face recognition streams",
        "100% full source code handover",
        "Custom ERP, CRM & database integrations",
        "Dedicated on-premise or cloud hosting setup",
        "Custom payroll structures & executive approval chains",
        "NABH / ISO audit-ready compliance reporting",
        "Dedicated account manager & SLA guarantee"
      ],
      popular: false,
      ctaText: "Consult Enterprise Lead",
      ctaHref: "#lead-form"
    }
  ]
};
