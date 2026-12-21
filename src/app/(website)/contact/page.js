
import ContactCards from "@/components/website/contact/ContactCards";
import ContactHero from "@/components/website/contact/ContactHero";
import ContactMapSection from "@/components/website/contact/ContactMapSection";
import ContactSection from "@/components/website/ContactSection";

export const metadata = {
  title: "Contact FFORGE360 | Let's Grow Your Business",

  description:
    "Get in touch with FFORGE360 for AI-powered digital marketing, SEO, web development and business growth solutions.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact FFORGE360 | Let's Grow Your Business",
    description:
      "Connect with FFORGE360 for digital marketing, SEO and business growth solutions.",
    url: "https://fforge360.com/contact",
    siteName: "FFORGE360",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact FFORGE360",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact FFORGE360",
    description:
      "Let's discuss your business growth with FFORGE360.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const ContactPage = () => {
  return (
    <>
      <ContactHero />
      <ContactCards />
      <ContactSection />
      <ContactMapSection />
    </>
  );
};

export default ContactPage;
