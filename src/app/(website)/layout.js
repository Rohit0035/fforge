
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
      "FFORGE360 | AI-Powered Digital Marketing & Business Growth",
    template: "%s | FFORGE360",
  },

  description:
    "FFORGE360 helps businesses grow with AI-powered digital marketing, SEO, web development, business strategy, automation and technology solutions. Forge Growth. Engineer Success.",

  keywords: [
    "FFORGE360",
    "AI-powered marketing",
    "digital marketing agency",
    "digital marketing services",
    "business growth solutions",
    "business growth strategy",
    "SEO services",
    "search engine optimization",
    "performance marketing",
    "social media marketing",
    "website development",
    "web design and development",
    "AI automation services",
    "business process automation",
    "digital transformation",
    "technology solutions",
    "branding and creative services",
    "lead generation services",
    "online marketing solutions",
    "marketing strategy",
    "business consulting",
    "digital growth agency",
    "AI business solutions",
    "marketing automation",
    "conversion optimization",
    "growth marketing",
    "FFORGE360 digital solutions",
  ],

  authors: [
    {
      name: "FFORGE360",
      url: "https://fforge360.com/",
    },
  ],

  creator: "FFORGE360",
  publisher: "FFORGE360",

  metadataBase: new URL("https://fforge360.com/"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "FFORGE360 | Forge Growth. Engineer Success.",

    description:
      "Transform your business with FFORGE360. Explore AI-powered marketing, digital strategy, SEO, web development, automation and innovative technology solutions designed to drive business growth.",

    url: "https://fforge360.com/",
    siteName: "FFORGE360",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt:
          "FFORGE360 - AI-Powered Marketing & Business Growth",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "FFORGE360 | AI-Powered Marketing & Business Growth",

    description:
      "Forge Growth. Engineer Success. Discover AI-powered marketing, SEO, web development, business strategy and technology solutions with FFORGE360.",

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
