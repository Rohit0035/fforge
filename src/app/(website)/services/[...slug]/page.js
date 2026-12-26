import { notFound } from "next/navigation";

import { servicesData } from "@/data/servicesData";
import ServicePageLayout from "@/components/website/services/ServicePageLayout";

export const dynamicParams = false;

export async function generateStaticParams() {
    return servicesData.map((service) => ({
        slug: service.slug.split("/"),
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const service = servicesData.find(
        (item) => item.slug === slug.join("/")
    );

    if (!service) return {};

    const canonicalUrl = `https://fforge-two.vercel.app/services/${slug.join("/")}/`;

    return {
        title: service.seo.title,
        description: service.seo.description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: service.seo.title,
            description: service.seo.description,
            url: canonicalUrl,
            type: "website",
        },
    };
}

export default async function ServiceDetailPage({ params }) {
    const { slug } = await params;

    const service = servicesData.find(
        (item) => item.slug === slug.join("/")
    );

    if (!service) notFound();

    return <ServicePageLayout service={service} />;
}