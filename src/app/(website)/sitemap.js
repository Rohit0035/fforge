
import { servicesData } from "@/data/servicesData";

const BASE_URL = "https://fforge360.com";

export default function sitemap() {
    // Main website pages
    const staticPages = [
        "",
        "/services",
        "/industries",
        "/solutions",
        "/technology",
        "/locations",
        "/insights",
        "/resources",
        "/about-us",
        "/contact",
    ];

    const staticUrls = staticPages.map((route) => ({
        url: `${BASE_URL}${route}/`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === "" ? 1 : 0.8,
    }));

    // Dynamic service detail pages
    const serviceUrls = servicesData.map((service) => ({
        url: `${BASE_URL}/services/${service.slug.join("/")}/`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: service.slug.length === 1 ? 0.8 : 0.7,
    }));

    return [
        ...staticUrls,
        ...serviceUrls,
    ];
}
