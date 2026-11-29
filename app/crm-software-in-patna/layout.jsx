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
import { crmPricingConfig } from "../../src/data/crm-pricing";
import { crmFaqData } from "../../src/data/crm-faq";

export const dynamic = "force-static";

export const metadata = {
  title: "CRM Software in Patna, Bihar | Lead & Sales CRM",
  description: "Custom CRM software in Patna to capture leads, automate WhatsApp follow-ups and track sales in one dashboard. Book a free demo from Webflora Technologies.",
  keywords: [
    "CRM software in Patna",
    "CRM software Bihar",
    "real estate CRM Patna",
    "lead management software Patna",
    "CRM for coaching institutes",
    "WhatsApp CRM India",
    "custom CRM development Patna",
    "sales CRM software Bihar",
    "best CRM in Patna",
    "Webflora CRM"
  ].join(", "),
  alternates: {
    canonical: "https://webfloratechnologies.com/crm-software-in-patna",
  },
  openGraph: {
    title: "CRM Software in Patna, Bihar | Lead & Sales CRM",
    description: "Custom CRM software in Patna to capture leads, automate WhatsApp follow-ups and track sales in one dashboard. Book a free demo from Webflora Technologies.",
    url: "https://webfloratechnologies.com/crm-software-in-patna",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora CRM Software in Patna, Bihar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CRM Software in Patna, Bihar | Lead & Sales CRM",
    description: "Custom CRM software in Patna to capture leads, automate WhatsApp follow-ups and track sales in one dashboard. Book a free demo from Webflora Technologies.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  },
};

export default function CRMLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - CRM Software Development in Patna",
      url: "https://webfloratechnologies.com/crm-software-in-patna",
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
      name: "Custom CRM Software Development in Patna, Bihar",
      serviceType: "Sales Pipeline, Lead Management & WhatsApp CRM Software",
      description: "Custom sales CRM software for real estate, coaching institutes, and businesses in Patna. Automatic lead capture, telecaller tracking, and WhatsApp follow-ups.",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora Sales & Lead CRM",
      operatingSystem: "Cloud Web App, Android, iOS, Windows, Mac",
      applicationCategory: "BusinessApplication",
      description: "Custom lead management and sales CRM software built in Patna, Bihar. Visual Kanban pipeline, telecaller call logs, and WhatsApp automation.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/crm-software-in-patna",
      offers: {
        price: String(crmPricingConfig.plans[0]?.rawPrice || 24999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/crm-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: "46"
      }
    }),
    buildProductSchema({
      name: "Webflora Custom Sales CRM",
      description: "Custom sales CRM software in Patna with automated lead capture from Facebook ads, Google ads, and WhatsApp.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/crm-software-in-patna",
      offers: {
        price: String(crmPricingConfig.plans[0]?.rawPrice || 24999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/crm-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: 46
      }
    }),
    buildAggregateRatingSchema({
      ratingValue: "4.9",
      reviewCount: 46,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Custom Sales CRM"
      }
    }),
    buildReviewSchema({
      authorName: "Vikram Malhotra",
      reviewRating: 5,
      reviewBody: "Webflora CRM streamlined our real estate site visit bookings and recovered ₹1.4 Cr in closed deals. Outstanding support in Patna!",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora CRM Software"
      }
    }),
    buildHowToSchema({
      name: "How We Set Up Your Custom CRM in Patna",
      description: "A 5-step process to configure lead pipelines, import data, and train your sales team.",
      steps: [
        {
          name: "Workflow Discovery",
          text: "We map your sales stages, lead sources, enquiry channels, and team hierarchy."
        },
        {
          name: "CRM Configuration & Pipeline Setup",
          text: "We set up custom lead stages, telecaller assignment rules, and WhatsApp follow-up templates."
        },
        {
          name: "Lead Source Integration",
          text: "Connect Facebook Lead Ads, Google Ads, website forms, and Justdial directly via webhooks."
        },
        {
          name: "Sales Team Training",
          text: "We train your telecallers and sales managers on-site in Patna or via live interactive screen sessions."
        },
        {
          name: "Go-Live & Dedicated Local Support",
          text: "Launch with real-time lead capture, analytics dashboard, and direct phone/WhatsApp assistance."
        }
      ]
    }),
    buildItemListSchema(
      [
        "Visual Kanban Pipeline",
        "Multi-Channel Lead Auto-Capture",
        "WhatsApp Automation & 1-Click Messaging",
        "Telecaller Call Logs & Performance Tracking",
        "Role-Based Access & Data Masking",
        "Automated Follow-Up Reminders",
        "Conversion Analytics & Owner Mobile App",
        "Custom API & ERP Integrations"
      ],
      "Key Modules of Webflora CRM Software in Patna"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/crm-software-in-patna#overview" },
      { name: "Modules", url: "https://webfloratechnologies.com/crm-software-in-patna#modules" },
      { name: "Pipeline", url: "https://webfloratechnologies.com/crm-software-in-patna#pipeline" },
      { name: "Pricing", url: "https://webfloratechnologies.com/crm-software-in-patna#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/crm-software-in-patna#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "https://webfloratechnologies.com" },
      { name: "Software", url: "https://webfloratechnologies.com/software" },
      { name: "CRM Software in Patna", url: "https://webfloratechnologies.com/crm-software-in-patna" }
    ]),
    buildFAQPageSchema(crmFaqData),
    buildWebPageSchema({
      name: "CRM Software in Patna, Bihar | Lead & Sales CRM",
      url: "https://webfloratechnologies.com/crm-software-in-patna",
      description: "Custom CRM software in Patna to capture leads, automate WhatsApp follow-ups and track sales in one dashboard. Book a free demo from Webflora Technologies."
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
