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
import { whatsappPricingConfig } from "../../src/data/whatsapp-pricing";
import { whatsappFaqData } from "../../src/data/whatsapp-faq";

export const dynamic = "force-static";

export const metadata = {
  title: "WhatsApp Automation Company in Patna | Official API",
  description: "WhatsApp Business API, chatbots and automated follow-ups for Patna businesses. Capture leads, send updates and reply 24/7. Free demo from Webflora.",
  keywords: [
    "WhatsApp automation company in Patna",
    "WhatsApp Business API provider Patna",
    "WhatsApp chatbot Patna",
    "WhatsApp marketing software Bihar",
    "WhatsApp CRM",
    "WhatsApp API for schools",
    "WhatsApp automation for real estate",
    "Webflora WhatsApp automation",
    "official WhatsApp Business platform Patna"
  ].join(", "),
  alternates: {
    canonical: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna",
  },
  openGraph: {
    title: "WhatsApp Automation Company in Patna | Official API",
    description: "WhatsApp Business API, chatbots and automated follow-ups for Patna businesses. Capture leads, send updates and reply 24/7. Free demo from Webflora.",
    url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora Technologies WhatsApp Automation Company in Patna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp Automation Company in Patna | Official API",
    description: "WhatsApp Business API, chatbots and automated follow-ups for Patna businesses. Capture leads, send updates and reply 24/7. Free demo from Webflora.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  },
};

export default function WhatsAppLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - WhatsApp Automation Company in Patna",
      url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna",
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
      name: "WhatsApp Automation & Official Business API Services in Patna",
      description: "Official Meta WhatsApp Business API setup, 24/7 AI chatbots, shared team inboxes, automated drip lead follow-ups, and ERP integrations for Patna & Bihar businesses.",
      serviceType: "WhatsApp Business API & Automation Services",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora WhatsApp Automation Platform",
      operatingSystem: "Cloud Web App, Android, iOS, Windows, Mac",
      applicationCategory: "BusinessApplication",
      description: "Official Meta WhatsApp Business API platform with shared multi-agent inbox, conversational chatbots, CRM webhook integration, and automated transactional alerts.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna",
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: "52"
      },
      offers: {
        price: String(whatsappPricingConfig.plans[0]?.rawPrice || 14999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna"
      }
    }),
    buildProductSchema({
      name: "Webflora WhatsApp Business API Software",
      description: "Enterprise WhatsApp automation system featuring multi-agent inbox, automated CRM sync, Meta-approved broadcast campaigns, and zero ban risk.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna",
      offers: {
        price: String(whatsappPricingConfig.plans[0]?.rawPrice || 14999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: 52
      }
    }),
    buildAggregateRatingSchema({
      ratingValue: "4.9",
      reviewCount: 52,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora WhatsApp Automation Platform"
      }
    }),
    buildReviewSchema({
      authorName: "Rahul Kumar",
      reviewRating: 5,
      reviewBody: "Webflora set up our official Meta WhatsApp API with zero ban risk and automated 48-hour follow-up sequences. Increased site visits by 48%!",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora WhatsApp Automation Platform"
      }
    }),
    buildHowToSchema({
      name: "How We Set Up Official WhatsApp Automation in Patna",
      description: "A 6-step structured process to configure the official Meta WhatsApp API, design chatbots, connect your CRM, and launch team inboxes safely.",
      steps: [
        {
          name: "Discovery Call & Process Audit",
          text: "We analyze your customer journey, incoming enquiry channels, recurring FAQ questions, and existing business software."
        },
        {
          name: "Meta Account & Official API Setup",
          text: "We handle Meta Business Manager verification, dedicated phone number onboarding, and WhatsApp Business Profile setup."
        },
        {
          name: "Flow Design & Template Approval",
          text: "We script custom chatbot interaction flows and submit WhatsApp message templates to Meta for official compliance approval."
        },
        {
          name: "CRM & Software Integration",
          text: "We connect the WhatsApp API with your CRM, school ERP, billing system, or website via webhooks for automated event alerts."
        },
        {
          name: "Team Training & Live Launch",
          text: "We train your telecallers, sales executives, and support staff on using the shared team inbox and conversation dashboard."
        },
        {
          name: "Optimization & Local Patna Support",
          text: "We continuously refine bot reply accuracy, monitor message delivery rates, and provide dedicated local support in Patna."
        }
      ]
    }),
    buildItemListSchema(
      [
        "Official Meta WhatsApp Business API Setup",
        "24/7 Rule-Based & AI Conversational Chatbots",
        "Multi-Agent Shared Team Inbox",
        "Automated Lead Capture & Drip Follow-Ups",
        "Transactional Alerts (Invoices, Fees, Orders)",
        "Meta-Approved Opt-In Broadcast Campaigns",
        "CRM, Billing & School ERP Integrations",
        "Interactive Buttons, Lists & Catalogs",
        "Anti-Ban Zero Risk Architecture",
        "Hindi & Hinglish Conversational Flows"
      ],
      "Key Modules of Webflora WhatsApp Automation in Patna"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna#overview" },
      { name: "Capabilities", url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna#features" },
      { name: "Safety Policy", url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna#safety" },
      { name: "Pricing", url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "https://webfloratechnologies.com" },
      { name: "Software", url: "https://webfloratechnologies.com/software" },
      { name: "WhatsApp Automation Company in Patna", url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna" }
    ]),
    buildFAQPageSchema(whatsappFaqData),
    buildWebPageSchema({
      name: "WhatsApp Automation Company in Patna | Official API",
      url: "https://webfloratechnologies.com/whatsapp-automation-company-in-patna",
      description: "WhatsApp Business API, chatbots and automated follow-ups for Patna businesses. Capture leads, send updates and reply 24/7. Free demo from Webflora."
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
