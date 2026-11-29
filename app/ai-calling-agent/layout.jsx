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

export const dynamic = "force-static";

export const metadata = {
  title: "AI Calling Agent for Business | AI Voice Agent Solutions | Webflora",
  description: "Automate your customer calls with intelligent AI calling agents by Webflora Technologies. Natural voice, Hindi & English multilingual, CRM integrations, and 24/7 lead qualification.",
  keywords: [
    "AI calling agent",
    "AI calling agent for business",
    "AI voice agent",
    "AI voice calling solution",
    "AI calling solution",
    "AI phone agent",
    "AI voice bot",
    "AI calling automation",
    "AI lead calling agent",
    "AI customer calling agent",
    "AI calling software",
    "AI calling agent in India",
    "AI voice agent development company",
    "AI calling agent development company",
    "AI voice agent Patna",
    "voice bot development India"
  ].join(", "),
  alternates: {
    canonical: "/ai-calling-agent",
  },
  openGraph: {
    title: "AI Calling Agent for Business | Intelligent Voice Automation",
    description: "Automate outbound and inbound phone calls with natural, conversational AI voice agents tailored for your business workflow and CRM.",
    url: "https://webfloratechnologies.com/ai-calling-agent",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora AI Calling Agent Solutions"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Calling Agent for Smarter, Automated Business Calls | Webflora",
    description: "Transform phone support and outbound sales with intelligent multilingual AI calling agents by Webflora Technologies.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  }
};

const aiCallingFaqs = [
  {
    question: "What is an AI Calling Agent?",
    answer: "An AI calling agent is an autonomous software system that conducts natural human-like voice conversations over the phone. It listens, understands intent using Large Language Models (LLMs), queries company databases in real time, and responds with sub-second latency in natural voices."
  },
  {
    question: "Can the AI Voice Agent speak Hindi and Indian regional accents?",
    answer: "Yes, 100%. Our voice agents are optimized for Indian conversational dynamics, supporting fluent English, Hindi, and colloquial Hinglish with natural Indian pronunciation and zero robotic delays."
  },
  {
    question: "Can the AI Agent connect to our existing CRM and calendar?",
    answer: "Yes. Webflora AI Calling Agents integrate directly via webhooks into your CRM, LeadSquared, Salesforce, HubSpot, Google Sheets, or custom ERP systems to log call summaries, update lead statuses, and schedule appointments instantly."
  },
  {
    question: "How does the AI agent handle complex customer inquiries?",
    answer: "If a caller asks a complex question outside the agent's knowledge parameters or requests a human manager, the agent executes an immediate, seamless warm transfer to your human team."
  },
  {
    question: "How much does an AI calling agent cost?",
    answer: "Our deployment models include flexible one-time custom development starting from ₹49,999 with source code ownership options, alongside low-cost per-minute telephony rates with zero lock-in."
  }
];

export default function AICallingAgentLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - AI Calling Agent & Voice Bot Engineering",
      url: "https://webfloratechnologies.com/ai-calling-agent",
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
      name: "AI Calling Agent & Voice Bot Development Services",
      serviceType: "AI Voice Calling Agent Development",
      description: "Custom AI calling agents for outbound sales qualification, inbound customer support, automated appointment booking, and Hindi/English multilingual voice workflows in Patna and India.",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora Autonomous AI Voice Calling System",
      operatingSystem: "Cloud Voice Gateway, Web, Telephony SIP/PSTN",
      applicationCategory: "CommunicationApplication",
      description: "Sub-second latency conversational AI calling agent with LLM speech recognition, natural voice synthesis, and multi-channel CRM synchronization.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/ai-calling-agent",
      offers: { price: "49999", priceCurrency: "INR", url: "https://webfloratechnologies.com/ai-calling-agent" },
      aggregateRating: { ratingValue: 4.9, reviewCount: 64 }
    }),
    buildProductSchema({
      name: "Webflora AI Calling Voice Agent Software",
      description: "Enterprise voice AI bot software supporting natural voice conversations, automated call scheduling, and lead qualification.",
      category: "Artificial Intelligence Software",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/ai-calling-agent",
      offers: { price: "49999", priceCurrency: "INR", url: "https://webfloratechnologies.com/ai-calling-agent" },
      aggregateRating: { ratingValue: 4.9, reviewCount: 64 }
    }),
    buildAggregateRatingSchema({
      ratingValue: 4.9,
      reviewCount: 64,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Autonomous AI Voice Calling System"
      }
    }),
    buildReviewSchema({
      authorName: "Amitesh Ranjan",
      reviewRating: 5,
      reviewBody: "Webflora's AI voice agent qualified 500+ daily inbound calls in Hindi and English with zero hold times. Transformed our admissions call center!",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora AI Calling Agent"
      }
    }),
    buildHowToSchema({
      name: "How We Deploy Custom AI Calling Agents for Your Business",
      description: "A 5-step structured engineering process to script, train, integrate, and launch conversational AI voice agents.",
      steps: [
        { name: "Voice Scripting & Dialogue Architecture", text: "Map conversation flows, customer objection handlers, dynamic variables, and qualification criteria." },
        { name: "LLM & Voice Engine Calibration", text: "Train domain knowledge base, configure natural voice accents (Hindi/English), and tune sub-second latency speech models." },
        { name: "Telephony & Telephony Gateway Setup", text: "Connect SIP trunks, cloud telephony numbers, and call recording storage with carrier grade uptime." },
        { name: "CRM & Calendar Webhook Integration", text: "Sync live call outcomes, lead dispositions, and meeting appointment slots directly into your business database." },
        { name: "Production Rollout & Quality Monitoring", text: "Live testing, sentiment analysis, audio transcript auditing, and human fallback tuning." }
      ]
    }),
    buildItemListSchema(
      [
        "Autonomous Inbound Voice Support Bot",
        "Outbound High-Volume Sales Calling Agent",
        "Hindi, English & Regional Dialect Fluency",
        "Sub-Second Latency Speech-to-Speech Engine",
        "Real-Time CRM & Calendar Booking Webhooks",
        "Call Recording, Transcript & Sentiment Analytics",
        "Human Agent Warm Transfer Capability",
        "Enterprise SIP & PSTN Telephony Gateway"
      ],
      "Key Capabilities of Webflora AI Calling Agent"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/ai-calling-agent#overview" },
      { name: "Audio Demo", url: "https://webfloratechnologies.com/ai-calling-agent#demo" },
      { name: "Industries", url: "https://webfloratechnologies.com/ai-calling-agent#industries" },
      { name: "Pricing", url: "https://webfloratechnologies.com/ai-calling-agent#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/ai-calling-agent#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "/" },
      { name: "Software", url: "/ai-calling-agent" },
      { name: "AI Calling Agent", url: "/ai-calling-agent" }
    ]),
    buildFAQPageSchema(aiCallingFaqs),
    buildWebPageSchema({
      name: "AI Calling Agent for Business | AI Voice Agent Solutions | Webflora",
      url: "https://webfloratechnologies.com/ai-calling-agent",
      description: "Automate your customer calls with intelligent AI calling agents by Webflora Technologies. Natural voice, Hindi & English multilingual, CRM integrations, and 24/7 lead qualification."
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
