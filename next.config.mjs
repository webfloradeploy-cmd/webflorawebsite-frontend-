import withBundleAnalyzer from "@next/bundle-analyzer";

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Disabling experimental compiler which might be causing slow renders on Windows
  reactCompiler: false, 
  
  async redirects() {
    return [
      {
        source: '/services',
        destination: '/it-company-in-patna',
        permanent: true,
      },
      {
        source: '/services/:path*',
        destination: '/it-company-in-patna/:path*',
        permanent: true,
      },
      {
        source: '/ecommerce-development',
        destination: '/ecommerce-website-development',
        permanent: true,
      },
      {
        source: '/e-commerce-website-development',
        destination: '/ecommerce-website-development',
        permanent: true,
      },
      {
        source: '/ecommerce-development-company',
        destination: '/ecommerce-website-development',
        permanent: true,
      },
      {
        source: '/ecommerce-development-company-in-patna',
        destination: '/ecommerce-website-development',
        permanent: true,
      },
      {
        source: '/software-development-company-in-patna',
        destination: '/it-company-in-patna/software-development-company-in-patna',
        permanent: true,
      },
      {
        source: '/hrms-software',
        destination: '/hrms-software-in-patna',
        permanent: true,
      },
      {
        source: '/crm-software',
        destination: '/crm-software-in-patna',
        permanent: true,
      },
      {
        source: '/erp-software',
        destination: '/erp-software-in-patna',
        permanent: true,
      },
      {
        source: '/billing-software',
        destination: '/billing-software-in-patna',
        permanent: true,
      },
      {
        source: '/billing-and-inventory-software',
        destination: '/billing-software-in-patna',
        permanent: true,
      },
      {
        source: '/school-erp-software',
        destination: '/school-erp-software-in-patna',
        permanent: true,
      },
      {
        source: '/school-management-software',
        destination: '/school-erp-software-in-patna',
        permanent: true,
      },
      {
        source: '/coaching-institute-software',
        destination: '/school-erp-software-in-patna',
        permanent: true,
      },
      {
        source: '/whatsapp-automation',
        destination: '/whatsapp-automation-company-in-patna',
        permanent: true,
      },
      {
        source: '/whatsapp-automation-company',
        destination: '/whatsapp-automation-company-in-patna',
        permanent: true,
      },
      {
        source: '/whatsapp-chatbot-patna',
        destination: '/whatsapp-automation-company-in-patna',
        permanent: true,
      },
      {
        source: '/whatsapp-business-api-provider-patna',
        destination: '/whatsapp-automation-company-in-patna',
        permanent: true,
      },
      {
        source: '/pharmacy-and-lab-software',
        destination: '/pharmacy-and-lab-software-in-patna',
        permanent: true,
      },
      {
        source: '/medical-store-software-in-patna',
        destination: '/pharmacy-and-lab-software-in-patna',
        permanent: true,
      },
      {
        source: '/pathology-lab-software-in-patna',
        destination: '/pharmacy-and-lab-software-in-patna',
        permanent: true,
      },
      {
        source: '/medical-store-billing-software-patna',
        destination: '/pharmacy-and-lab-software-in-patna',
        permanent: true,
      },
      {
        source: '/pathology-lab-software-patna',
        destination: '/pharmacy-and-lab-software-in-patna',
        permanent: true,
      },
    ];
  }, 
  
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "@iconify/react"],
  },
  
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  
  images: {
    minimumCacheTTL: 2592000, // Cache optimized images for 30 days (saves Fast Origin Transfer)
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)",
        locale: false,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})(nextConfig);
