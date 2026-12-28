import { Col, Container, Row } from "reactstrap";
import ResourcesListing from "@/components/website/resources/ResourcesListing";

export const metadata = {
    title: "Resources | Guides, Reports & Case Studies | FFORGE360",
    description:
        "Explore FFORGE360 resources, including marketing guides, industry reports, case studies and business growth insights.",
    alternates: {
        canonical: "https://fforge-two.vercel.app/resources/",
    },
    openGraph: {
        title: "Resources | FFORGE360",
        description:
            "Explore guides, reports and case studies to support your business growth.",
        url: "https://fforge-two.vercel.app/resources/",
        type: "website",
    },
};

export default function ResourcesPage() {
    return (
        <main>
            <section className="py-5 bg-light">
                <Container>
                    <Row>
                        <Col md="7" className="mx-auto">
                            <div className="text-center mx-auto mb-4">
                                <span className="text-st fw-bold text-uppercase text-brand-gradient small">
                                    Knowledge & Insights
                                </span>

                                <h2 className="fw-bold mt-2">
                                    Explore Our Resources
                                </h2>

                                <p className="text-secondary mb-0">
                                    Discover useful guides, reports, case studies and
                                    insights to help your business make smarter
                                    marketing and growth decisions.
                                </p>
                            </div>

                        </Col>
                    </Row>

                    <ResourcesListing />
                </Container>
            </section>
        </main>
    );
}