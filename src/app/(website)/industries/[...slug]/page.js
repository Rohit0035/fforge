
import { notFound } from "next/navigation";
import IndustryPageLayout from "@/components/website/industries/IndustryPageLayout";
import { industriesData } from "@/data/industriesData";

export const dynamicParams = false;

export function generateStaticParams() {
    return industriesData.map((industry) => ({
        slug: industry.slug.split("/"),
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const currentSlug = slug.join("/");

    const industry = industriesData.find(
        (item) => item.slug === currentSlug
    );

    if (!industry) return {};

    // const canonicalUrl = `https://fforge360.com/industries/${currentSlug}/`;
    const canonicalUrl = `https://fforge-two.vercel.app/industries/${slug.join("/")}/`;


    return {
        title: industry.seo.title,
        description: industry.seo.description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: industry.seo.title,
            description: industry.seo.description,
            url: canonicalUrl,
            type: "website",
        },
    };
}

export default async function IndustryDetailPage({ params }) {
    const { slug } = await params;
    const currentSlug = slug.join("/");

    const industry = industriesData.find(
        (item) => item.slug === currentSlug
    );

    if (!industry) notFound();

    return <IndustryPageLayout industry={industry} />;
}
