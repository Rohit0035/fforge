
import Link from "next/link";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import { FaArrowRight } from "react-icons/fa";
import { solutionsData } from "@/data/solutionsData";

export const metadata = {
    title: "Business Growth Solutions | FFORGE360",
    description:
        "Explore business growth, lead generation, marketing transformation and digital solutions from FFORGE360.",
};

export default function SolutionsPage() {
    return (
        <main>
            <section className="py-5 bg-light">
                <Container>
                    <Row className="justify-content-center text-center mb-5">
                        <Col lg={9}>
                            <span className="text-uppercase fw-semibold text-primary">
                                FFORGE360 Solutions
                            </span>

                            <h1 className="display-5 fw-bold mt-3">
                                Solutions That Drive Business Growth
                            </h1>

                            <p className="text-secondary mt-3">
                                Explore strategic marketing, digital transformation
                                and business growth solutions designed to move
                                your business forward.
                            </p>
                        </Col>
                    </Row>

                    <Row className="g-4">
                        {solutionsData.map((solution) => (
                            <Col lg={4} md={6} key={solution.slug.join("/")}>
                                <Card className="h-100 border-0 shadow-sm">
                                    <CardBody className="p-4">
                                        <h5 className="fw-bold">
                                            {solution.title}
                                        </h5>

                                        <p className="text-secondary">
                                            {solution.hero.description}
                                        </p>

                                        <Link
                                            href={`/solutions/${solution.slug.join("/")}/`}
                                            className="text-decoration-none fw-semibold"
                                        >
                                            Explore Solution{" "}
                                            <FaArrowRight />
                                        </Link>
                                    </CardBody>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>
        </main>
    );
}
