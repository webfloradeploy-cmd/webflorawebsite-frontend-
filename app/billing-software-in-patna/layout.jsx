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
import { billingPricingConfig } from "../../src/data/billing-pricing";
import { billingFaqData } from "../../src/data/billing-faq";

export const dynamic = "force-static";

export const metadata = {
  title: "Billing Software in Patna | GST Billing & Inventory",
  description: "GST billing and inventory software in Patna for shops, wholesalers and traders. Fast invoices, stock tracking, WhatsApp bills. Free demo from Webflora.",
  keywords: [
    "billing software in Patna",
    "GST billing software Patna",
    "inventory and billing software Bihar",
    "POS software Patna",
    "invoice software for small business",
    "billing software for shops",
    "wholesale billing software",
    "medical store billing software Patna",
    "retail billing software Bihar",
    "thermal printer billing software Patna",
    "Webflora billing software"
  ].join(", "),
  alternates: {
    canonical: "https://webfloratechnologies.com/billing-software-in-patna",
  },
  openGraph: {
    title: "Billing Software in Patna | GST Billing & Inventory",
    description: "GST billing and inventory software in Patna for shops, wholesalers and traders. Fast invoices, stock tracking, WhatsApp bills. Free demo from Webflora.",
    url: "https://webfloratechnologies.com/billing-software-in-patna",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora Billing Software in Patna, Bihar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Billing Software in Patna | GST Billing & Inventory",
    description: "GST billing and inventory software in Patna for shops, wholesalers and traders. Fast invoices, stock tracking, WhatsApp bills. Free demo from Webflora.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  },
  other: {
    thumbnail: "https://webfloratechnologies.com/title-logo.png",
  },
};

export default function BillingLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - Billing Software Development in Patna",
      url: "https://webfloratechnologies.com/billing-software-in-patna",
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
      name: "GST Billing & POS Software in Patna, Bihar",
      serviceType: "Retail POS, Wholesale GST Invoicing & Inventory Management Software",
      description: "Fast GST billing software, barcode POS counter, stock tracking, customer ledger, and WhatsApp bill dispatch in Patna, Bihar.",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora Billing & POS Software",
      operatingSystem: "Windows, Android, Web, iOS, Linux",
      applicationCategory: "BusinessApplication",
      description: "Fast GST billing and inventory software for shops, wholesalers, and traders in Patna, Bihar. Thermal printing, barcode scanner, and WhatsApp invoices.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/billing-software-in-patna",
      offers: {
        price: String(billingPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/billing-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: "58"
      }
    }),
    buildProductSchema({
      name: "Webflora GST Billing Software",
      description: "GST billing and inventory software in Patna for retail shops, medical pharmacies, wholesalers, and distributors.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/billing-software-in-patna",
      offers: {
        price: String(billingPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/billing-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: 58
      }
    }),
    buildAggregateRatingSchema({
      ratingValue: "4.9",
      reviewCount: 58,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora GST Billing Software"
      }
    }),
    buildReviewSchema({
      authorName: "Manoj Kumar",
      reviewRating: 5,
      reviewBody: "Webflora FastPOS generates bills in 0.8 seconds and cut our counter checkout queues by 70%. Best GST billing software in Patna.",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora FastPOS Billing Software"
      }
    }),
    buildHowToSchema({
      name: "How to Set Up GST Billing Software for Your Shop in Patna",
      description: "A 5-step structured process to install, configure, and launch fast POS billing and inventory tracking.",
      steps: [
        {
          name: "Requirement Call & Shop Assessment",
          text: "We review your item catalog, GST registration type, invoice print preferences, barcode scanners, and counter count."
        },
        {
          name: "Configuration & Working Demo",
          text: "We configure the software with your store logo, HSN codes, and print formats, demonstrating a live checkout test."
        },
        {
          name: "Data & Inventory Import",
          text: "We import your items, prices, barcodes, customer balances, and opening stock quantities from Excel, Tally, or legacy software."
        },
        {
          name: "Hands-on Counter Staff Training",
          text: "We train you and your cashiers on-site in Patna or online to create bills, apply discounts, and manage cash/UPI drawers in under 15 minutes."
        },
        {
          name: "Go-Live & Local Patna Support",
          text: "We go live at your counter, providing direct phone and WhatsApp support plus software updates."
        }
      ]
    }),
    buildItemListSchema(
      [
        "GST Invoicing & Bills of Supply",
        "Fast POS Counter Screen",
        "Live Inventory & Stock Alerts",
        "Customer & Supplier Ledgers",
        "WhatsApp & SMS Billing",
        "Dynamic UPI QR Payments",
        "Offline-First Billing Mode",
        "Accountant Reports & Tally Export"
      ],
      "Key Modules of Webflora Billing Software in Patna"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/billing-software-in-patna#overview" },
      { name: "Modules", url: "https://webfloratechnologies.com/billing-software-in-patna#modules" },
      { name: "Comparison", url: "https://webfloratechnologies.com/billing-software-in-patna#comparison" },
      { name: "Pricing", url: "https://webfloratechnologies.com/billing-software-in-patna#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/billing-software-in-patna#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "https://webfloratechnologies.com" },
      { name: "Software", url: "https://webfloratechnologies.com/software" },
      { name: "Billing Software in Patna", url: "https://webfloratechnologies.com/billing-software-in-patna" }
    ]),
    buildFAQPageSchema(billingFaqData),
    buildWebPageSchema({
      name: "Billing Software in Patna | GST Billing & Inventory",
      url: "https://webfloratechnologies.com/billing-software-in-patna",
      description: "GST billing and inventory software in Patna for shops, wholesalers and traders. Fast invoices, stock tracking, WhatsApp bills. Free demo from Webflora."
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
