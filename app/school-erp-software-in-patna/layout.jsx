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
import { schoolPricingConfig } from "../../src/data/school-pricing";
import { schoolFaqData } from "../../src/data/school-faq";

export const dynamic = "force-static";

export const metadata = {
  title: "School ERP Software in Patna | Coaching & School App",
  description: "School and coaching ERP in Patna with fee management, attendance, exams, results and a parent app. Built for Bihar institutes. Free demo from Webflora.",
  keywords: [
    "school ERP software in Patna",
    "school management software Bihar",
    "coaching institute management software Patna",
    "fee management software",
    "online exam software",
    "school app with parent login",
    "coaching ERP",
    "student attendance app",
    "Webflora school ERP",
    "report card software Patna"
  ].join(", "),
  alternates: {
    canonical: "https://webfloratechnologies.com/school-erp-software-in-patna",
  },
  openGraph: {
    title: "School ERP Software in Patna | Coaching & School App",
    description: "School and coaching ERP in Patna with fee management, attendance, exams, results and a parent app. Built for Bihar institutes. Free demo from Webflora.",
    url: "https://webfloratechnologies.com/school-erp-software-in-patna",
    siteName: "Webflora Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://webfloratechnologies.com/title-logo.png",
        width: 512,
        height: 512,
        alt: "Webflora Technologies School & Coaching ERP in Patna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "School ERP Software in Patna | Coaching & School App",
    description: "School and coaching ERP in Patna with fee management, attendance, exams, results and a parent app. Built for Bihar institutes. Free demo from Webflora.",
    images: ["https://webfloratechnologies.com/title-logo.png"],
  },
};

export default function SchoolLayout({ children }) {
  const jsonLdSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildProfessionalServiceSchema({
      name: "Webflora Technologies - School ERP Software Development in Patna",
      url: "https://webfloratechnologies.com/school-erp-software-in-patna",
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
      name: "School & Coaching ERP Software Development in Patna",
      description: "Custom ERP development for schools, colleges, and coaching institutes in Patna and Bihar. Fee collection, attendance, examination marksheets, parent app, and biometric sync.",
      serviceType: "School Management Software Development",
      areaServed: ["Patna", "Bihar", "India"]
    }),
    buildSoftwareApplicationSchema({
      name: "Webflora School & Coaching ERP",
      operatingSystem: "Cloud Web App, Android, iOS, Windows",
      applicationCategory: "EducationalApplication",
      description: "Comprehensive school and coaching ERP software built in Patna, Bihar. Includes online fee payment, biometric/RFID attendance, report cards, online test portal, and parent communication app.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/school-erp-software-in-patna",
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: "48"
      },
      offers: {
        price: String(schoolPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/school-erp-software-in-patna"
      }
    }),
    buildProductSchema({
      name: "Webflora School ERP Software",
      description: "All-in-one educational management ERP with student information system, WhatsApp fee reminders, exam report cards, and parent mobile application.",
      image: "https://webfloratechnologies.com/title-logo.png",
      url: "https://webfloratechnologies.com/school-erp-software-in-patna",
      offers: {
        price: String(schoolPricingConfig.plans[0]?.rawPrice || 19999),
        priceCurrency: "INR",
        url: "https://webfloratechnologies.com/school-erp-software-in-patna"
      },
      aggregateRating: {
        ratingValue: "4.9",
        reviewCount: 48
      }
    }),
    buildAggregateRatingSchema({
      ratingValue: "4.9",
      reviewCount: 48,
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora School & Coaching ERP"
      }
    }),
    buildReviewSchema({
      authorName: "Sister Mary",
      reviewRating: 5,
      reviewBody: "Webflora School ERP automated fee collections and WhatsApp report cards across 650 students in Kankarbagh with zero hassle.",
      itemReviewed: {
        "@type": "SoftwareApplication",
        "name": "Webflora School & Coaching ERP"
      }
    }),
    buildHowToSchema({
      name: "How We Set Up Your School ERP in Patna",
      description: "A 6-step structured process to configure, import data, train staff, and launch your school or coaching ERP.",
      steps: [
        {
          name: "Requirement Study",
          text: "We note your classes, fee structures, exam pattern, staff roles, and report card requirements."
        },
        {
          name: "Setup and Demo",
          text: "We configure the ERP and demonstrate a live working walkthrough with your own institute data samples."
        },
        {
          name: "Data Import",
          text: "We securely bring in student profiles, staff details, and pending fee dues from Excel or your current software."
        },
        {
          name: "Staff Training",
          text: "We train office staff, accountants, teachers, and principals on-site in Patna or online."
        },
        {
          name: "Parent App Launch",
          text: "We help you onboard parents with their mobile login credentials and a simple quick-start guide."
        },
        {
          name: "Ongoing Local Support",
          text: "Direct phone and WhatsApp support from our Patna team, along with continuous updates and feature enhancements."
        }
      ]
    }),
    buildItemListSchema(
      [
        "Admissions & Enquiry CRM",
        "Student Information System (SIS)",
        "Fee Management with Dynamic UPI QR",
        "Biometric & RFID Student Attendance",
        "Timetable & Batch Scheduling",
        "Exams & Custom Report Cards",
        "Online Test Portal for Coaching",
        "Parent & Student Mobile App",
        "Teacher Mobile App",
        "Staff Payroll & HRMS Integration",
        "Bus Transport GPS Tracking",
        "Student Data Safety (DPDP Act Aligned)"
      ],
      "Key Modules of Webflora School & Coaching ERP in Patna"
    ),
    buildSiteNavigationElementSchema([
      { name: "Overview", url: "https://webfloratechnologies.com/school-erp-software-in-patna#overview" },
      { name: "Modules", url: "https://webfloratechnologies.com/school-erp-software-in-patna#modules" },
      { name: "Curriculum Fit", url: "https://webfloratechnologies.com/school-erp-software-in-patna#institutes" },
      { name: "Pricing", url: "https://webfloratechnologies.com/school-erp-software-in-patna#pricing" },
      { name: "FAQs", url: "https://webfloratechnologies.com/school-erp-software-in-patna#faq" }
    ]),
    buildBreadcrumbListSchema([
      { name: "Home", url: "https://webfloratechnologies.com" },
      { name: "Software", url: "https://webfloratechnologies.com/software" },
      { name: "School ERP Software in Patna", url: "https://webfloratechnologies.com/school-erp-software-in-patna" }
    ]),
    buildFAQPageSchema(schoolFaqData),
    buildWebPageSchema({
      name: "School ERP Software in Patna | Coaching & School App",
      url: "https://webfloratechnologies.com/school-erp-software-in-patna",
      description: "School and coaching ERP in Patna with fee management, attendance, exams, results and a parent app. Built for Bihar institutes. Free demo from Webflora."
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
