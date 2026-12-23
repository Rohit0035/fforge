
import { notFound } from "next/navigation";
import { solutionsData } from "@/data/solutionsData";
import SolutionPageLayout from "@/components/website/solutions/SolutionPageLayout";

export function generateStaticParams() {
    return solutionsData.map((solution) => ({
        slug: solution.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const solution = solutionsData.find(
        (item) => item.slug.join("/") === slug.join("/")
    );

    if (!solution) return {};

    // const canonicalUrl = `https://fforge360.com/solutions/${slug.join("/")}/`;
    const canonicalUrl = `https://fforge-two.vercel.app/solutions/${slug.join("/")}/`;

    return {
        title: solution.seo.title,
        description: solution.seo.description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: solution.seo.title,
            description: solution.seo.description,
            url: canonicalUrl,
            type: "website",
        },
    };
}

export default async function SolutionDetailPage({ params }) {
    const { slug } = await params;

    const solution = solutionsData.find(
        (item) => item.slug.join("/") === slug.join("/")
    );

    if (!solution) notFound();

    return <SolutionPageLayout solution={solution} />;
}
