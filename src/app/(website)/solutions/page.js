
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
            <section className="py-5 bg-dark-st">
                <Container>
                    <Row className="justify-content-center text-center mb-3">
                        <Col lg={9}>
                            <span className="text-uppercase fw-semibold bg-brand-gradient py-2 px-3 rounded-pill small">
                                FFORGE360 Solutions
                            </span>

                            <h2 className="fw-bold mt-3 text-white">
                                Solutions That Drive Business Growth
                            </h2>

                            <p className=" mt-2 text-white">
                                Explore strategic marketing, digital transformation
                                and business growth solutions.
                            </p>
                        </Col>
                    </Row>

                    <Row className="g-4">
                        {solutionsData.map((solution) => (
                            <Col xs="12" sm="12" md="6" lg="4" key={solution.slug.join("/")}>
                                <Card className="h-100 border-0 shadow-lg bg-transparent rounded-4 border-bottom border-light">
                                    <CardBody className="p-4">
                                        <h5 className="fw-bold text-white">
                                            {solution.title}
                                        </h5>

                                        <p className="small text-white">
                                            {solution.hero.description}
                                        </p>

                                        <Link
                                            href={`/solutions/${solution.slug.join("/")}/`}
                                            className="text-decoration-none fw-semibold text-st"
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
