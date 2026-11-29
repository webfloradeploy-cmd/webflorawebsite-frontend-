import {
  buildSoftwareApplicationSchema,
  buildProductSchema,
  buildBreadcrumbListSchema,
  buildFAQPageSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
  buildOrganizationSchema,
  buildLocalBusinessSchema,
  buildProfessionalServiceSchema,
  buildServiceSchema,
  buildHowToSchema,
  buildItemListSchema,
  buildSiteNavigationElementSchema,
  buildAggregateRatingSchema,
  buildReviewSchema,
  toGraphSchema,
} from "../lib/schemas";
import { hrmsPricingConfig } from "../../src/data/hrms-pricing";
import { hrmsFaqData } from "../../src/data/hrms-faq";

export const dynamic = "force-static";

export const metadata = {
  title: "HRMS Software in Patna, Bihar | Payroll & HR System",
  description: "Best HRMS & payroll software in Patna. Automate attendance, leave, payroll and PF/ESI in one system. Custom-built by Webflora. Book a free demo today.",
  keywords: [
    "HRMS software in Patna",
    "payroll software in Bihar",
    "HR software Patna",
    "attendance and payroll software Bihar",
    "HR management software Patna",
    "employee management system Bihar",
    "biometric attendance and payroll Patna",
    "best HRMS software in Bihar",
    "statutory compliance payroll software Patna",
    "Webflora HRMS Patna"
  ].join(", "),
  alternates: {
    canonical: "https://webfloratechnologies.com/hrms-software-in-patna",
  },
  openGraph: {
    title: "HRMS Software in Patna, Bihar | Payroll & HR System",
    description: "Best HRMS & payroll software in Patna. Automate attendance, leave, payroll and PF/ESI in one system. Custom-built by Webflora. Book a free demo today.",
    url: "https://webfloratechnologies.com/hrms-software-in-patna",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora HRMS Software in Patna, Bihar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HRMS Software in Patna, Bihar | Payroll & HR System",
    description: "Best HRMS & payroll software in Patna. Automate attendance, leave, payroll and PF/ESI in one system. Custom-built by Webflora. Book a free demo today.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  },
};

export default function HRMSLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - HRMS Software Development in Patna",
      url: "https://webfloratechnologies.com/hrms-software-in-patna",
      telephone: "+918540814729",
      email: "hello@webfloratechnologies.com",
      address: {
        streetAddress: "Mother Teresa Path, West Ramkrishna Nagar",
        addressLocality: "Patna",
        addressRegion: "Bihar",
        postalCode: "800027",
        addressCountry: "IN"
      },
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildWebSiteSchema(),
    buildServiceSchema({
      name: "HRMS & Statutory Payroll Software Development in Patna, Bihar",
      serviceType: "Human Resource Management & Automated Bihar Payroll System",
      description: "Automate biometric attendance, leave policies, Bihar PF/ESI statutory deductions, and employee self-service mobile app in Patna.",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora HRMS & Payroll System",
      operatingSystem: "Cloud Web App, Android, iOS, Windows, Mac",
      applicationCategory: "BusinessApplication",
      description: "Comprehensive HR management and payroll software in Patna, Bihar. eSSL biometric hardware sync, leave approvals, salary slips, and PF/ESI compliance.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/hrms-software-in-patna",
      offers: {
        price: String(hrmsPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/hrms-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: "50"
      }
    }),
    buildProductSchema({
      name: "Webflora HRMS Software",
      description: "Enterprise HRMS software with employee database, biometric attendance sync, automated salary processing, and ESS mobile portal.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/hrms-software-in-patna",
      offers: {
        price: String(hrmsPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/hrms-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: 50
      }
    }),
    buildAggregateRatingSchema({
      ratingValue: "4.9",
      reviewCount: 50,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora HRMS & Payroll System"
      }
    }),
    buildReviewSchema({
      authorName: "Dr. S. K. Singh",
      reviewRating: 5,
      reviewBody: "Webflora HRMS transformed attendance tracking and payroll across our faculty and staff in Patna with zero calculation errors.",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora HRMS & Payroll System"
      }
    }),
    buildHowToSchema({
      name: "How to Implement Webflora HRMS in Patna, Bihar",
      description: "A 5-step methodology to implement automated HRMS, biometric attendance, and statutory payroll across your Bihar organization.",
      steps: [
        { name: "Workforce & Policy Discovery", text: "We analyze shift timings, branch structures across Bihar, leave policies, statutory deductions (PF/ESI/PT), and existing biometric hardware." },
        { name: "Architecture & Compliance Setup", text: "We configure your customized Webflora HRMS instance, setting up salary structures, designation matrices, approval workflows, and role permissions." },
        { name: "Hardware Sync & Cloud Deployment", text: "Connect existing eSSL, ZKTeco, or CCTV streams to our edge-caching API. Test live punch feeds, dynamic QR kiosks, and GPS mobile apps." },
        { name: "Staff Onboarding & Trial Run", text: "Run a parallel 7-day shadow payroll cycle to verify zero discrepancies. Train HR managers, accountants, and team leads with live demonstrations." },
        { name: "Go-Live & Dedicated Local Support", text: "Switch to 100% automated HR operations with ongoing maintenance, Patna on-premise support visits, and direct WhatsApp engineer assistance." }
      ]
    }),
    buildItemListSchema(
      [
        "Employee Directory & Lifecycle Management",
        "Multi-Mode Attendance Sync (Face, QR, Biometric, GPS)",
        "Leave Management & Multi-Tier Approvals",
        "Automated Bihar Statutory Payroll (PF, ESI, TDS, PT)",
        "Recruitment & Paperless Onboarding",
        "Employee Self-Service (ESS) Mobile Portal",
        "Reports & Analytics with ECR Export",
        "Role-Based Access Control & Audit Trails"
      ],
      "Key Modules of Webflora HRMS Software in Patna"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/hrms-software-in-patna#overview" },
      { name: "Modules", url: "https://webfloratechnologies.com/hrms-software-in-patna#features" },
      { name: "Compliance", url: "https://webfloratechnologies.com/hrms-software-in-patna#compliance" },
      { name: "Pricing", url: "https://webfloratechnologies.com/hrms-software-in-patna#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/hrms-software-in-patna#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "https://webfloratechnologies.com" },
      { name: "Software", url: "https://webfloratechnologies.com/software" },
      { name: "HRMS Software in Patna", url: "https://webfloratechnologies.com/hrms-software-in-patna" }
    ]),
    buildFAQPageSchema(hrmsFaqData),
    buildWebPageSchema({
      name: "HRMS Software in Patna, Bihar | Payroll & HR System",
      url: "https://webfloratechnologies.com/hrms-software-in-patna",
      description: "Best HRMS & payroll software in Patna. Automate attendance, leave, payroll and PF/ESI in one system. Custom-built by Webflora."
    })
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toGraphSchema(jsonLdSchema)) }}
      />
      {children}
    </>
  );
}
