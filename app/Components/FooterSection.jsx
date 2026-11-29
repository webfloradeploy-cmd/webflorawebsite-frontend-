// components/FooterSection.jsx
import Link from "next/link";
import Image from "next/image";
import SafeIcon from "../it-company-in-patna/components/client/SafeIcon";
import NewsletterForm from "./NewsletterForm";

export default function FooterSection() {
  return (
    <footer className="relative w-full pt-20 pb-28 sm:pb-20 md:pb-10 overflow-hidden bg-[#050505] text-neutral-300 selection:bg-[#ff3b00] selection:text-white">
      {/* Ambient background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-[20%] left-[10%] w-96 h-96 rounded-full opacity-[0.08]" style={{ background: "radial-gradient(circle, #ff3b00 0%, transparent 70%)" }} />
        <div className="absolute bottom-[10%] right-[5%] w-80 h-80 rounded-full opacity-[0.1]" style={{ background: "radial-gradient(circle, #1e3a8a 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* CTA */}
        <div className="relative group w-full p-[1px] rounded-3xl bg-gradient-to-r from-white/10 via-white/5 to-white/10 overflow-hidden mb-20 hover:from-[#ff3b00]/50 hover:via-[#ff3b00]/20 hover:to-[#ff3b00]/50 transition-all duration-700">
          <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative bg-[#0a0a0a]/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-2">
                Ready to shape the future?
              </h2>
              <p className="text-neutral-300 text-sm md:text-base font-light">
                Build scalable digital systems designed for growth, automation, and long-term business success.
              </p>
            </div>
            <Link
              href="/contact"
              aria-label="Start your project with Webflora Technologies"
              className="group/btn relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#d93200] hover:bg-[#c22d00] text-white text-sm font-bold tracking-wide rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(217,50,0,0.4)] hover:scale-105"
            >
              <span className="relative z-10">Start Free Trial</span>
              <SafeIcon
                icon="solar:arrow-right-linear"
                width={20}
                className="relative z-10 transition-transform group-hover/btn:translate-x-1"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />
            </Link>
          </div>
        </div>

        {/* Local SEO Paragraph */}
        <div className="mb-12 border-t border-white/5 pt-12">
          <p className="text-neutral-300 text-sm md:text-base leading-relaxed font-light text-center max-w-4xl mx-auto">
            <strong className="text-white font-medium">Webflora Technologies</strong> is a Patna-based software development and digital solutions company helping startups, local businesses, coaching institutes, ecommerce brands, and enterprises across Bihar and India build scalable digital systems.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20 border-t border-white/5 pt-16">
          {/* Brand */}
          <div className="lg:col-span-4 flex flex-col space-y-8">
            <div className="relative group w-fit">
              <div className="absolute -inset-4 bg-[#ff3b00]/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center gap-2">
                <span className="text-2xl font-semibold tracking-tighter text-white">
                  Webflora<span className="text-[#ff3b00]"> .Technologies</span>
                </span>
              </div>
            </div>

            <p className="text-neutral-300 text-sm leading-relaxed font-light max-w-sm">
              A Patna-based digital solutions company offering web development, mobile app development, custom software, digital marketing, and AI automation across India.
            </p>

            {/* MSME Badge */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 w-fit mt-2">
              <Image src="/msme-logo.webp" alt="MSME Registered Software Company Patna" className="h-6 object-contain grayscale opacity-80" width={100} height={24} loading="lazy" />
              <div className="flex flex-col">
                <span className="text-xs text-white font-medium">MSME Registered </span>
                <span className="text-[10px] text-neutral-300 font-mono">Udyam No: UDYAM-BR-26-0183379</span>
              </div>
            </div>

            {/* Newsletter */}
            <NewsletterForm />

            {/* Social */}
            <div className="flex items-center gap-4 pt-4">
              {[
                { icon: "logos:linkedin", url: "https://www.linkedin.com/company/webfloratechnologies/", label: "LinkedIn" },
                { icon: "logos:facebook", url: "https://www.facebook.com/profile.php?id=61580014195502", label: "Facebook" },
                { icon: "logos:instagram", url: "https://www.instagram.com/webflora.technologies?igsh=aW5lNnk1Z2g1ZXRq", label: "Instagram" },
                { icon: "logos:x", url: "#", label: "Twitter" },
                { icon: "solar:medal-star-bold", url: "https://jsdl.in/DT-47BSTKJRVB9", label: "Justdial" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${social.label} page`}
                  className="magnetic-wrap w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/5 text-neutral-300 hover:text-white hover:border-[#ff3b00]/50 hover:bg-[#ff3b00]/10 hover:shadow-[0_0_15px_rgba(255,59,0,0.3)] transition-all duration-300"
                >
                  <SafeIcon
                    icon={social.icon}
                    className="magnetic-content"
                    width={16}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">
            <div className="md:col-span-3">
              <FooterColumn
                title="Services"
                links={[
                  { text: "SEO Services in Patna", url: "/seo-services-in-patna" },
                  { text: "eCommerce Website Development", url: "/ecommerce-website-development" },
                  { text: "Web Development", url: "/it-company-in-patna/website-development-company-in-patna" },
                  { text: "App Development", url: "/it-company-in-patna/mobile-app-development-company-in-patna" },
                  { text: "AI Automation", url: "/it-company-in-patna/ai-automation-company-in-patna" },
                  { text: "Software Development in Patna", url: "/it-company-in-patna/software-development-company-in-patna" },
                  { text: "Digital Marketing", url: "/it-company-in-patna/digital-marketing-agency-in-patna" }
                ]}
              />
            </div>
            <div className="md:col-span-3">
              <FooterColumn
                title="Product"
                links={[
                  { text: "Home", url: "/" },
                  { text: "HRMS Software in Patna", url: "/hrms-software-in-patna" },
                  { text: "CRM Software in Patna", url: "/crm-software-in-patna" },
                  { text: "ERP Software in Patna", url: "/erp-software-in-patna" },
                  { text: "Billing Software in Patna", url: "/billing-software-in-patna" },
                  { text: "School ERP Software in Patna", url: "/school-erp-software-in-patna" },
                  { text: "WhatsApp Automation in Patna", url: "/whatsapp-automation-company-in-patna" },
                  { text: "Pharmacy & Lab Software in Patna", url: "/pharmacy-and-lab-software-in-patna" },
                  { text: "Attendance Software", url: "/attendance-management-software" },
                  { text: "AI Calling Agent", url: "/ai-calling-agent" },
                  { text: "AI Chatbots", url: "/it-company-in-patna/ai-chatbot-company-in-patna" },
                  { text: "EHR Software", url: "/electronic-health-records-software" },
                  { text: "About us", url: "/about" },
                  { text: "Services", url: "/it-company-in-patna" },
                  { text: "Case Studies", url: "/case-studies" },
                  { text: "Blog", url: "/blog" }
                ]}
              />
            </div>
            <div className="md:col-span-2">
              <FooterColumn
                title="Company"
                links={[
                  { text: "Instagram", url: "https://www.instagram.com/webflora.technologies?igsh=aW5lNnk1Z2g1ZXRq" },
                  { text: "LinkedIn", url: "https://www.linkedin.com/company/webfloratechnologies/" },
                  { text: "Careers", url: "/career" }
                ]}
                badgeIndex={2}
              />
            </div>
            <div className="md:col-span-4 flex flex-col space-y-6">
              <h3 className="text-white text-sm font-bold tracking-widest uppercase">
                Contact
              </h3>
              <address className="not-italic flex flex-col space-y-4 text-sm text-neutral-300 font-light">
                <div className="flex items-center gap-3">
                  <IconCircle icon="solar:letter-linear" />
                  <a href="mailto:hello@webfloratechnologies.com" className="hover:text-white transition-colors">
                    hello@webfloratechnologies.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <IconCircle icon="solar:letter-linear" />
                  <a href="mailto:info@webfloratechnologies.com" className="hover:text-white transition-colors">
                    info@webfloratechnologies.com
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <IconCircle icon="solar:map-point-linear" />
                  <span className="leading-snug">Mother Teresa Path, West Ramkrishna Nagar, Patna, Bihar 800027</span>
                </div>
                <div className="flex items-center gap-3 whitespace-nowrap">
                  <IconCircle icon="solar:phone-linear" />
                  +91 85408 14729
                </div>
              </address>

              <div className="pt-4">
                <h3 className="text-white text-sm font-bold tracking-widest uppercase mb-4">
                  Legal
                </h3>
                <ul className="flex flex-col space-y-2 text-xs text-neutral-300">
                  <li>
                    <Link href="/privacy-policy" className="hover:text-white transition-colors cursor-pointer">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms-of-service" className="hover:text-white transition-colors cursor-pointer">
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative pt-8">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-[#ff3b00]/40 to-transparent blur-[1px]" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-neutral-300">
            <div className="flex items-center gap-2">
              <span>© <time dateTime="2026">2026</time> Webflora Technologies</span>
              <span className="w-1 h-1 rounded-full bg-neutral-700" />
              <span>All systems operational</span>
            </div>

            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-white transition-colors cursor-pointer">Privacy & Security</Link>
              <Link href="/sitemap.xml" className="hover:text-white transition-colors cursor-pointer">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links, badgeIndex }) {
  return (
    <div className="flex flex-col space-y-6">
      <h3 className="text-white text-sm font-bold tracking-widest uppercase">
        {title}
      </h3>
      <ul className="flex flex-col space-y-4">
        {links.map((link, i) => {
          const text = typeof link === "string" ? link : link.text;
          const url = typeof link === "string" ? link.toLowerCase().replace(' ', '-') : link.url;
          const isExternal = url.startsWith('http');

          const linkClass = "group flex items-center text-sm text-neutral-300 hover:text-[#ff3b00] transition-colors font-light cursor-pointer";
          const content = (
            <>
              <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 opacity-0 group-hover:opacity-100 text-[#ff3b00] mr-0 group-hover:mr-2">
                /
              </span>
              {text}
              {text === "AI Chatbots" && (
                <span className="ml-2 text-[10px] font-black uppercase tracking-wider bg-[#ff3b00] text-black px-2 py-0.5 rounded">
                  SaaS
                </span>
              )}
              {badgeIndex === i && (
                <>
                  {" "}
                  <span className="ml-2 text-[10px] bg-white/10 text-white px-1.5 py-0.5 rounded border border-white/10">
                    Hiring
                  </span>
                </>
              )}
            </>
          );

          return (
            <li key={i}>
              {isExternal ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${text}`}
                  className={linkClass}
                >
                  {content}
                </a>
              ) : (
                <Link
                  href={url}
                  className={linkClass}
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function IconCircle({ icon }) {
  return (
    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#ff3b00]">
      <SafeIcon icon={icon} width={16} />
    </div>
  );
}
