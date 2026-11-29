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
  title: "Electronic Health Records Software | Custom EMR Systems & Medical Billing",
  description: "Webflora Technologies builds custom electronic health records software, EHR systems & EMR software. Secure patient charts, medical billing, and medical dictation starting at ₹45,000.",
  keywords: "electronic health records software, medical billing software, medical billing software for small business, electronic medical record systems, home care software, athena emr system, electronic medical records software, medical dictation software, medical software, emr systems, ehr systems, ehr software, best ehr for mental health, epic emr system, electronic health record systems, epic ehr system",
  alternates: {
    canonical: "/electronic-health-records-software",
  },
  openGraph: {
    title: "Electronic Health Records Software | Custom EMR & Billing",
    description: "Webflora Technologies builds custom electronic health records software, EHR systems & EMR software. Secure patient charts, medical billing, and medical dictation.",
    url: "https://webfloratechnologies.com/electronic-health-records-software",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora Electronic Health Records Software",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Electronic Health Records Software | Custom EMR & Billing",
    description: "Webflora Technologies builds custom electronic health records software, EHR systems & EMR software. Secure patient charts, medical billing, and medical dictation.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  }
};

const ehrFaqs = [
  {
    question: "What is the difference between an EHR and an EMR?",
    answer: "An EMR (Electronic Medical Record) contains standard clinical data collected within a single clinic or hospital. An EHR (Electronic Health Record) is a broader, interoperable system designed to share patient data seamlessly across multiple healthcare providers, labs, pharmacies, and insurance providers."
  },
  {
    question: "Is your Electronic Health Records software HIPAA and DPDP compliant?",
    answer: "Yes, 100%. We enforce end-to-end AES-256 and TLS encryption, role-based access control, cryptographic audit logs, automated daily backups, and strict consent-driven access aligned with HIPAA and India's Digital Personal Data Protection (DPDP) Act."
  },
  {
    question: "Can this software integrate with our lab analyzers and pharmacy billing?",
    answer: "Yes. Webflora EHR integrates directly with our in-house Pharmacy and Laboratory Information System (LIS), connecting clinical prescriptions with instant dispensing and diagnostic test results in real time."
  },
  {
    question: "Do you provide AI voice medical dictation?",
    answer: "Yes. We incorporate AI-powered voice-to-text dictation that transcribes doctor observations, diagnoses, and prescription notes directly into structured electronic charts with 99%+ clinical accuracy."
  },
  {
    question: "Can we own the complete source code of the EHR software?",
    answer: "Yes. In our custom enterprise deployment models, we offer 100% source code ownership and self-hosted on-premise or private cloud server deployments with zero recurring per-doctor SaaS fees."
  }
];

export default function EHRLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - Healthcare Software & EHR Development",
      url: "https://webfloratechnologies.com/electronic-health-records-software",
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
      name: "Healthcare Software Engineering & EHR Development",
      serviceType: "Custom Healthcare EMR/EHR Solutions",
      description: "HIPAA-compliant EHR database architecture, patient portal development, medical billing, and DICOM image integrations in Patna and India.",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora Custom EHR & EMR Electronic Health Records Software",
      operatingSystem: "Web, Cloud, Windows, Linux, iOS, Android",
      applicationCategory: "HealthApplication",
      description: "Custom-coded HIPAA compliant EMR and EHR databases, medical billing software, and voice dictation systems built with Next.js & React.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/electronic-health-records-software",
      offers: { price: "45000", priceCurrency: "INR", url: "https://webfloratechnologies.com/electronic-health-records-software" },
      aggregateRating: { ratingValue: 4.95, reviewCount: 88 }
    }),
    buildProductSchema({
      name: "Custom EHR & EMR Healthcare Software",
      description: "HIPAA compliant electronic medical record management software for clinics, hospitals, and diagnostic labs.",
      category: "Healthcare SaaS & Custom Software",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/electronic-health-records-software",
      offers: { price: "45000", priceCurrency: "INR", url: "https://webfloratechnologies.com/electronic-health-records-software" },
      aggregateRating: { ratingValue: 4.95, reviewCount: 88 }
    }),
    buildAggregateRatingSchema({
      ratingValue: 4.95,
      reviewCount: 88,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Custom EHR & EMR Electronic Health Records Software"
      }
    }),
    buildReviewSchema({
      authorName: "Dr. Rajesh V. Verma",
      reviewRating: 5,
      reviewBody: "Webflora built our custom hospital EMR system with voice transcription and HIPAA security. Flawless execution and support!",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora Custom EHR & EMR Electronic Health Records Software"
      }
    }),
    buildHowToSchema({
      name: "How to Implement Custom EHR Software for Hospitals & Clinics",
      description: "A 5-step implementation guide to transitioning clinical charts, OPD/IPD registers, and billing to custom EHR software.",
      steps: [
        { name: "Clinical Workflow Audit", text: "Map OPD consultation stages, IPD bed allocations, nurse indents, and laboratory order flows." },
        { name: "HIPAA Database Architecture", text: "Configure encrypted patient database tables, ICD-10 medical coding sets, and role-based permissions." },
        { name: "Legacy Medical Chart Migration", text: "Import patient histories, doctor registries, and past consultation logs safely from legacy software." },
        { name: "Medical Staff & Clinician Training", text: "Train resident doctors, nursing staff, billing cashiers, and receptionists on fast electronic charting." },
        { name: "Live Clinical Deployment & Local Support", text: "Go live with 24/7 dedicated engineering support, automated cloud backups, and zero downtime." }
      ]
    }),
    buildItemListSchema(
      [
        "Electronic Patient Charting & History",
        "AI Voice-to-Text Medical Dictation",
        "OPD, IPD & Bed Allocation System",
        "Integrated Medical Billing & Insurance Claims",
        "E-Prescription & Pharmacy Dispensing Integration",
        "Pathology Lab Order & PACS Imaging Interfacing",
        "Patient Portal Mobile App",
        "HIPAA & DPDP Compliance Security Architecture"
      ],
      "Key Modules of Webflora Electronic Health Records Software"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/electronic-health-records-software#overview" },
      { name: "Features", url: "https://webfloratechnologies.com/electronic-health-records-software#features" },
      { name: "Architecture", url: "https://webfloratechnologies.com/electronic-health-records-software#architecture" },
      { name: "Pricing", url: "https://webfloratechnologies.com/electronic-health-records-software#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/electronic-health-records-software#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "/" },
      { name: "Software", url: "/electronic-health-records-software" },
      { name: "EHR Software", url: "/electronic-health-records-software" }
    ]),
    buildFAQPageSchema(ehrFaqs),
    buildWebPageSchema({
      name: "Electronic Health Records Software | Custom EMR Systems & Medical Billing",
      url: "https://webfloratechnologies.com/electronic-health-records-software",
      description: "Webflora Technologies builds custom electronic health records software, EHR systems & EMR software. Secure patient charts, medical billing, and medical dictation starting at ₹45,000."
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
