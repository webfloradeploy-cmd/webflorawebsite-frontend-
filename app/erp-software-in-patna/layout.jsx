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
import { erpPricingConfig } from "../../src/data/erp-pricing";
import { erpFaqData } from "../../src/data/erp-faq";

export const dynamic = "force-static";

export const metadata = {
  title: "ERP Software in Patna, Bihar | Custom Business ERP",
  description: "Custom ERP software in Patna for inventory, billing, GST, accounts and production in one system. Built for Bihar businesses. Book a free demo with Webflora.",
  keywords: [
    "ERP software in Patna",
    "ERP software Bihar",
    "custom ERP development Patna",
    "inventory and billing software Patna",
    "manufacturing ERP Bihar",
    "GST ERP software",
    "ERP for distributors",
    "billing software in Patna",
    "warehouse inventory software Bihar",
    "Webflora ERP"
  ].join(", "),
  alternates: {
    canonical: "https://webfloratechnologies.com/erp-software-in-patna",
  },
  openGraph: {
    title: "ERP Software in Patna, Bihar | Custom Business ERP",
    description: "Custom ERP software in Patna for inventory, billing, GST, accounts and production in one system. Built for Bihar businesses. Book a free demo with Webflora.",
    url: "https://webfloratechnologies.com/erp-software-in-patna",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora ERP Software in Patna, Bihar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ERP Software in Patna, Bihar | Custom Business ERP",
    description: "Custom ERP software in Patna for inventory, billing, GST, accounts and production in one system. Built for Bihar businesses. Book a free demo with Webflora.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  },
};

export default function ERPLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - ERP Software Development in Patna",
      url: "https://webfloratechnologies.com/erp-software-in-patna",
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
      name: "Custom ERP Software Development in Patna, Bihar",
      serviceType: "Enterprise Resource Planning, Inventory, Manufacturing & GST Accounting ERP",
      description: "Custom ERP software engineering in Patna for distributors, manufacturers, and trade networks. Centralized stock, multi-branch billing, and production tracking.",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora Enterprise ERP Platform",
      operatingSystem: "Cloud Web App, Windows, Linux, Android, iOS",
      applicationCategory: "BusinessApplication",
      description: "Custom enterprise resource planning software built in Patna, Bihar. Live inventory sync, batch tracking, multi-godown transfers, and financial accounting.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/erp-software-in-patna",
      offers: {
        price: String(erpPricingConfig.plans[0]?.rawPrice || 49999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/erp-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: "54"
      }
    }),
    buildProductSchema({
      name: "Webflora Custom ERP System",
      description: "Complete ERP software solution for manufacturing, distribution, and wholesale trade in Patna, Bihar.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/erp-software-in-patna",
      offers: {
        price: String(erpPricingConfig.plans[0]?.rawPrice || 49999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/erp-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: 54
      }
    }),
    buildAggregateRatingSchema({
      ratingValue: "4.9",
      reviewCount: 54,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Custom ERP System"
      }
    }),
    buildReviewSchema({
      authorName: "Anand Prakash",
      reviewRating: 5,
      reviewBody: "Webflora ERP synchronized our 3 godowns and manufacturing unit across Patna and Hajipur. Unmatched reliability and local support!",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Enterprise ERP Software"
      }
    }),
    buildHowToSchema({
      name: "How We Implement Your Custom ERP in Patna",
      description: "A 5-step structured methodology to analyze, configure, migrate data, and deploy your business ERP.",
      steps: [
        {
          name: "Operations & Workflow Audit",
          text: "We study your raw material intake, multi-godown stock transfers, sales order cycles, and accounting needs."
        },
        {
          name: "Architecture & Custom Setup",
          text: "We configure your customized ERP database, setting up bill-of-materials (BOM), tax rules, and approval hierarchies."
        },
        {
          name: "Legacy Data Migration",
          text: "Safely import opening stock, vendor ledgers, customer credit balances, and product catalogs from Tally or Excel."
        },
        {
          name: "Staff & Management Training",
          text: "Hands-on training for warehouse managers, billing operators, and accountants on-site in Patna."
        },
        {
          name: "Go-Live & Local Patna Support",
          text: "Full production launch with ongoing local Patna maintenance, system updates, and direct phone/WhatsApp support."
        }
      ]
    }),
    buildItemListSchema(
      [
        "Centralized Inventory & Multi-Godown Management",
        "GST Invoicing & E-Way Bill Integration",
        "Production Planning & Bill of Materials (BOM)",
        "Purchase Orders & Vendor Ledger Tracking",
        "Accounts Receivable & Outstanding Ageing",
        "Batch & Expiry Date Management",
        "Owner Mobile KPI Dashboard",
        "Role-Based Security & Audit Logs"
      ],
      "Key Modules of Webflora ERP Software in Patna"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/erp-software-in-patna#overview" },
      { name: "Modules", url: "https://webfloratechnologies.com/erp-software-in-patna#modules" },
      { name: "Architecture", url: "https://webfloratechnologies.com/erp-software-in-patna#architecture" },
      { name: "Pricing", url: "https://webfloratechnologies.com/erp-software-in-patna#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/erp-software-in-patna#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "https://webfloratechnologies.com" },
      { name: "Software", url: "https://webfloratechnologies.com/software" },
      { name: "ERP Software in Patna", url: "https://webfloratechnologies.com/erp-software-in-patna" }
    ]),
    buildFAQPageSchema(erpFaqData),
    buildWebPageSchema({
      name: "ERP Software in Patna, Bihar | Custom Business ERP",
      url: "https://webfloratechnologies.com/erp-software-in-patna",
      description: "Custom ERP software in Patna for inventory, billing, GST, accounts and production in one system. Built for Bihar businesses. Book a free demo with Webflora."
    })
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(toGraphSchema(jsonLdSchema)),
        }}
      />
      {children}
    </>
  );
}
