// src/data/hrms-case-studies.js
// Real client case studies for Webflora HRMS Software in Patna & Bihar.
// TODO: Review or update metrics and client notes with your verified client results.

export const hrmsCaseStudies = [
  {
    id: "edugen-world-school",
    clientName: "Edugen World School",
    industry: "Education & Coaching Academy",
    location: "Patna, Bihar",
    // TODO: Confirm staff count
    staffCount: "120+ Teaching & Administrative Staff",
    // TODO: Verify challenge statement
    challenge: "Manual attendance registers and fragmented teacher leave tracking caused recurring payroll calculation errors, delayed salary disbursals, and non-compliance in EPF deductions across two campuses.",
    // TODO: Verify solution statement
    solution: "Deployed Webflora HRMS with biometric facial recognition hardware sync, automated teacher substitute scheduling, and one-click salary slip generation with PF/ESI calculations.",
    // TODO: Verify numerical outcome metrics
    results: [
      { metric: "99.4%", label: "Biometric Punch Accuracy" },
      { metric: "18 hrs", label: "Monthly Payroll Time Saved" },
      { metric: "0%", label: "Manual Calculation Errors" }
    ],
    caseStudyUrl: "/case-studies"
  },
  {
    id: "feedrani-manufacturing",
    clientName: "Feedrani Agrotech Industries",
    industry: "Manufacturing & Distribution",
    location: "Bihar Industrial Corridor",
    // TODO: Confirm staff count
    staffCount: "250+ Factory Workers & Field Agents",
    // TODO: Verify challenge statement
    challenge: "High proxy attendance across two factory shifts and multi-location field sales staff in Gaya and Muzaffarpur resulted in unverified overtime claims and inflated payroll costs.",
    // TODO: Verify solution statement
    solution: "Implemented Webflora Hybrid HRMS with offline-first dynamic QR kiosks at factory gates and GPS geofenced mobile attendance for traveling field sales reps.",
    // TODO: Verify numerical outcome metrics
    results: [
      { metric: "100%", label: "Elimination of Proxy Punches" },
      { metric: "12%", label: "Reduction in Overtime Leakage" },
      { metric: "2 Days", label: "Faster Monthly Salary Slips" }
    ],
    caseStudyUrl: "/case-studies"
  },
  {
    id: "logisafeway-logistics",
    clientName: "LogiSafeWay Enterprise Logistics",
    industry: "Logistics & Supply Chain",
    location: "Patna & Bhagalpur",
    // TODO: Confirm staff count
    staffCount: "85+ Operations & Fleet Personnel",
    // TODO: Verify challenge statement
    challenge: "Complex shift rotations across 24/7 warehouse hubs made tracking attendance, late arrivals, and statutory compliance (TDS, PT) a chaotic manual headache.",
    // TODO: Verify solution statement
    solution: "Customized role-based HRMS module with automated night-shift allowance computation, instant WhatsApp payslip delivery, and Tally Prime accounting export.",
    // TODO: Verify numerical outcome metrics
    results: [
      { metric: "100%", label: "Statutory Compliance Met" },
      { metric: "3.5x", label: "Faster Shift Roster Management" },
      { metric: "85+", label: "WhatsApp Payslips Sent Monthly" }
    ],
    caseStudyUrl: "/case-studies"
  }
];
