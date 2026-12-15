// app/layout.js
import "@/assets/styles/globals.css";
import "@/assets/styles/custom.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "yet-another-react-lightbox/styles.css";
import ClientLayout from "./ClientLayout";
import GSAPAnimations from "@/components/website/animations/GSAPAnimations";

export const metadata = {
  title: {
    default:
      "Alpha Edge IT Services | IT Hardware & Networking Solutions UK",
    template: "%s | Alpha Edge IT Services",
  },

  description:
    "Alpha Edge IT Services provides enterprise IT hardware and networking solutions across the UK, including switches, routers, firewalls, servers, storage, cabling and networking equipment.",

  keywords: [
    "Alpha Edge IT Services",
    "IT hardware UK",
    "IT hardware supplier UK",
    "enterprise IT hardware",
    "IT equipment UK",
    "networking equipment UK",
    "network switches UK",
    "network switches supplier",
    "routers and firewalls UK",
    "enterprise routers",
    "network firewalls",
    "servers and compute UK",
    "server hardware UK",
    "enterprise servers",
    "storage NAS SAN UK",
    "NAS storage UK",
    "SAN storage UK",
    "network storage solutions",
    "hubs and media converters",
    "media converters UK",
    "optics cabling and power",
    "network cabling UK",
    "fiber optic networking UK",
    "enterprise networking solutions",
    "IT infrastructure UK",
    "business IT equipment",
    "network hardware supplier UK",
    "Cisco networking equipment",
    "HPE Aruba networking",
    "Dell IT hardware",
    "Fortinet networking",
    "IT hardware procurement",
    "IT hardware supply UK",
  ],

  authors: [
    {
      name: "Alpha Edge IT Services",
      url: "https://www.alphaedgeitservices.co.uk/",
    },
  ],

  creator: "Alpha Edge IT Services",
  publisher: "Alpha Edge IT Services",

  metadataBase: new URL("https://www.alphaedgeitservices.co.uk/"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Alpha Edge IT Services | Enterprise IT Hardware & Networking UK",

    description:
      "Source enterprise IT hardware and networking equipment from Alpha Edge IT Services. Explore switches, routers, firewalls, servers, storage, optics, cabling and more.",

    url: "https://www.alphaedgeitservices.co.uk/",
    siteName: "Alpha Edge IT Services",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt:
          "Alpha Edge IT Services - Enterprise IT Hardware & Networking Solutions",
      },
    ],

    locale: "en_GB",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Alpha Edge IT Services | IT Hardware & Networking UK",

    description:
      "Enterprise IT hardware, networking equipment, switches, routers, firewalls, servers, storage, cabling and infrastructure solutions across the UK.",

    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <GSAPAnimations />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
