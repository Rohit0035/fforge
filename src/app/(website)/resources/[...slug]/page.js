import { notFound } from "next/navigation";

import { resourcesData } from "@/data/resourcesData";
import ResourcePageLayout from "@/components/website/resources/ResourcePageLayout";

export const dynamicParams = false;

export function generateStaticParams() {
    return resourcesData.map((resource) => ({
        slug: resource.slug.split("/"),
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const resource = resourcesData.find(
        (item) => item.slug === slug.join("/")
    );

    if (!resource) return {};

    const canonicalUrl =
        `https://fforge-two.vercel.app/resources/${slug.join("/")}/`;

    return {
        title: resource.seo.title,
        description: resource.seo.description,
        keywords: resource.seo.keywords,

        alternates: {
            canonical: canonicalUrl,
        },

        openGraph: {
            title: resource.seo.title,
            description: resource.seo.description,
            url: canonicalUrl,
            type: "article",
            images: resource.image
                ? [{ url: resource.image, alt: resource.title }]
                : [],
        },
    };
}

export default async function ResourceDetailPage({ params }) {
    const { slug } = await params;

    const resource = resourcesData.find(
        (item) => item.slug === slug.join("/")
    );

    if (!resource) notFound();

    return <ResourcePageLayout resource={resource} />;
}