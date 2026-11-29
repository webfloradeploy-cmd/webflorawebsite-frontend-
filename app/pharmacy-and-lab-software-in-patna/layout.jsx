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
import { pharmacyPricingConfig } from "../../src/data/pharmacy-pricing";
import { pharmacyFaqData } from "../../src/data/pharmacy-faq";

export const dynamic = "force-static";

export const metadata = {
  title: "Pharmacy & Lab Software in Patna | Medical Store & LIS",
  description: "Medical store billing with batch and expiry tracking, plus pathology lab software with WhatsApp reports. Built for Patna chemists and labs. Free demo.",
  keywords: [
    "pharmacy software in Patna",
    "medical store billing software Patna",
    "pathology lab software Patna",
    "lab management software Bihar",
    "pharmacy management software",
    "diagnostic centre software",
    "chemist shop billing software",
    "LIS software India",
    "Webflora pharmacy software",
    "pathology software with WhatsApp reports"
  ].join(", "),
  alternates: {
    canonical: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna",
  },
  openGraph: {
    title: "Pharmacy & Lab Software in Patna | Medical Store & LIS",
    description: "Medical store billing with batch and expiry tracking, plus pathology lab software with WhatsApp reports. Built for Patna chemists and labs. Free demo.",
    url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora Technologies Pharmacy & Lab Software in Patna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharmacy & Lab Software in Patna | Medical Store & LIS",
    description: "Medical store billing with batch and expiry tracking, plus pathology lab software with WhatsApp reports. Built for Patna chemists and labs. Free demo.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  },
};

export default function PharmacyLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - Pharmacy & Lab Software Development in Patna",
      url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna",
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
      name: "Pharmacy & Pathology Lab Software Development in Patna",
      description: "Custom software development for retail chemists, wholesale pharma distributors, and diagnostic pathology labs in Patna and Bihar. Batch expiry tracking, GST invoices, and automated WhatsApp lab reports.",
      serviceType: "Healthcare Software Development",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora Pharmacy & Lab Management System",
      operatingSystem: "Cloud Web App, Windows POS, Android Tablet",
      applicationCategory: "MedicalApplication",
      description: "Comprehensive medical store billing, batch-expiry management, and pathology Laboratory Information System (LIS) built in Patna, Bihar. Includes barcode scanning, analyser interfacing, and WhatsApp patient reports.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna",
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: "44"
      },
      offers: {
        price: String(pharmacyPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna"
      }
    }),
    buildProductSchema({
      name: "Webflora Pharmacy & Diagnostic Lab Software",
      description: "All-in-one chemist and diagnostic software featuring FEFO batch expiry control, GST tax invoices, patient report formatting, and doctor referral accounting.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna",
      offers: {
        price: String(pharmacyPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: 44
      }
    }),
    buildAggregateRatingSchema({
      ratingValue: "4.9",
      reviewCount: 44,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Pharmacy & Lab Management System"
      }
    }),
    buildReviewSchema({
      authorName: "Ankit Kumar",
      reviewRating: 5,
      reviewBody: "Webflora Pharmacy software solved our medicine expiry leakages with FEFO alerts and fast thermal billing. Best chemist software in Patna!",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Pharmacy & Lab Software"
      }
    }),
    buildHowToSchema({
      name: "How We Set Up Pharmacy & Lab Software in Patna",
      description: "A 6-step structured process to install, configure, import medicine/test masters, and train staff on-site in Patna.",
      steps: [
        {
          name: "Requirement & Hardware Assessment",
          text: "We review your medicine catalog, test panels, referral doctor models, thermal printers, barcode scanners, and counter count."
        },
        {
          name: "Setup & Working Demo",
          text: "We configure the software with your store GSTIN or lab letterhead, normal reference ranges, and demonstrate a live test entry."
        },
        {
          name: "Data & Master Import",
          text: "We import your medicine database, salt compositions, suppliers, patient records, and opening stock from Excel or legacy systems."
        },
        {
          name: "Hardware & Analyser Setup",
          text: "We connect thermal receipt printers, barcode label printers, handheld scanners, and supported pathology lab analysers."
        },
        {
          name: "On-Site Staff Training",
          text: "We train cashiers, lab technicians, and pathologists on-site in Patna or online until every operator is confident."
        },
        {
          name: "Go-Live & Local Patna Support",
          text: "Direct phone, WhatsApp, and on-site support from our Patna office, ensuring zero counter downtime."
        }
      ]
    }),
    buildItemListSchema(
      [
        "Medicine GST Billing & POS Counter",
        "Batch, Expiry & MRP FEFO Tracking",
        "Supplier Purchase & Free Scheme Handling",
        "Schedule-H Prescription Register",
        "Patient Registration & Test Billing",
        "Custom Branded Lab Reports with Digital Signatures",
        "Automated WhatsApp Lab Report Delivery",
        "Pathologist Verification & Critical Alerts",
        "Doctor Referral Commission Accounting",
        "Multi-Branch Collection Centre Network"
      ],
      "Key Modules of Webflora Pharmacy & Lab Software in Patna"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna#overview" },
      { name: "Pharmacy Modules", url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna#pharmacy" },
      { name: "Lab Modules", url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna#lab" },
      { name: "Compliance", url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna#compliance" },
      { name: "Pricing", url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "https://webfloratechnologies.com" },
      { name: "Software", url: "https://webfloratechnologies.com/software" },
      { name: "Pharmacy & Lab Software in Patna", url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna" }
    ]),
    buildFAQPageSchema(pharmacyFaqData),
    buildWebPageSchema({
      name: "Pharmacy & Lab Software in Patna | Medical Store & LIS",
      url: "https://webfloratechnologies.com/pharmacy-and-lab-software-in-patna",
      description: "Medical store billing with batch and expiry tracking, plus pathology lab software with WhatsApp reports. Built for Patna chemists and labs. Free demo."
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
