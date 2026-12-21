import React from "react";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/servicesData";

const SITE_URL = "https://fforge360.com";

export const dynamicParams = false;

export function generateStaticParams() {
    return servicesData.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const service = servicesData.find(
        (item) => item.slug.join("/") === slug.join("/")
    );

    if (!service) {
        return {};
    }

    const canonical = `${SITE_URL}/services/${slug.join("/")}/`;

    return {
        title: service.metaTitle,
        description: service.metaDescription,

        alternates: {
            canonical,
        },

        robots: {
            index: true,
            follow: true,
        },

        openGraph: {
            title: service.metaTitle,
            description: service.metaDescription,
            url: canonical,
            siteName: "FFORGE360",
            type: "website",
        },
    };
}

const ServicePage = async ({ params }) => {
    const { slug } = await params;

    const service = servicesData.find(
        (item) => item.slug.join("/") === slug.join("/")
    );

    if (!service) {
        notFound();
    }

    const breadcrumbs = [
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        ...service.slug.map((item, index) => ({
            name:
                index === service.slug.length - 1
                    ? service.title
                    : item
                          .split("-")
                          .map(
                              (word) =>
                                  word.charAt(0).toUpperCase() +
                                  word.slice(1)
                          )
                          .join(" "),
            url: `/services/${service.slug.slice(0, index + 1).join("/")}/`,
        })),
    ];

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.url}`,
        })),
    };

    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbSchema).replace(
                        /</g,
                        "\\u003c"
                    ),
                }}
            />

            {/* Breadcrumb */}
            <section className="bg-light py-3">
                <div className="container">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb mb-0">
                            {breadcrumbs.map((item, index) => (
                                <li
                                    key={item.url}
                                    className={`breadcrumb-item ${
                                        index === breadcrumbs.length - 1
                                            ? "active"
                                            : ""
                                    }`}
                                    aria-current={
                                        index === breadcrumbs.length - 1
                                            ? "page"
                                            : undefined
                                    }
                                >
                                    {index === breadcrumbs.length - 1 ? (
                                        item.name
                                    ) : (
                                        <a
                                            href={item.url}
                                            className="text-decoration-none"
                                        >
                                            {item.name}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </nav>
                </div>
            </section>

            {/* Service Hero */}
            <section className="py-5 bg-white">
                <div className="container py-lg-5">
                    <div className="row align-items-center">
                        <div className="col-lg-8">
                            <span className="badge bg-primary mb-3">
                                FFORGE360 SERVICES
                            </span>

                            <h1 className="display-4 fw-bold mb-4">
                                {service.title}
                            </h1>

                            <p className="fs-5 text-secondary mb-4">
                                {service.description}
                            </p>

                            <a
                                href="/contact/"
                                className="btn btn-primary rounded-pill px-4 py-3 fw-semibold"
                            >
                                Discuss Your Project
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ServicePage;