import { notFound } from "next/navigation";
import { insightsData } from "@/data/insightsData";
import InsightsPageLayout from "@/components/website/insights/InsightsPageLayout";

export const dynamicParams = false;

export async function generateStaticParams() {
    return insightsData.map((insight) => ({
        slug: insight.slug.split("/"),
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const insight = insightsData.find(
        (item) => item.slug === slug.join("/")
    );

    if (!insight) return {};

    const canonicalUrl = `https://fforge-two.vercel.app/insights/${slug.join("/")}/`;

    return {
        title: insight.seo.title,
        description: insight.seo.description,
        keywords: insight.seo.keywords,

        alternates: {
            canonical: canonicalUrl,
        },

        openGraph: {
            title: insight.seo.title,
            description: insight.seo.description,
            url: canonicalUrl,
            type: "article",
        },
    };
}

export default async function InsightDetailPage({ params }) {
    const { slug } = await params;

    const insight = insightsData.find(
        (item) => item.slug === slug.join("/")
    );

    if (!insight) notFound();

    return <InsightsPageLayout insight={insight} />;
}