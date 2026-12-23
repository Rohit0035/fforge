
import React from "react";
import { Container, Row, Col } from "reactstrap";
import { FaArrowRight } from "react-icons/fa";

const SolutionOverview = ({ data }) => {
    return (
        <section id="solution-overview" className="py-5">
            <Container className="">
                <Row className="align-items-center g-3">
                    <Col lg="5" data-aos="zoom-in">
                        <span className="text-brand-gradient fw-bold text-uppercase small">
                            {data.eyebrow}
                        </span>

                        <h2 className="display-6 fw-bold mt-3">
                            {data.title}
                        </h2>
                    </Col>

                    <Col lg="7" data-aos="zoom-in">
                        <p className="text-secondary">
                            {data.description}
                        </p>

                        <div className="bg-light border-start border-4 border-info rounded-3 p-4 mt-4">
                            <h5 className="fw-bold mb-2">
                                A smarter way forward
                            </h5>
                            <p className="text-secondary mb-0">
                                {data.highlight}
                            </p>
                        </div>

                        <a
                            href="/contact/"
                            className="text-st text-decoration-none fw-bold d-inline-flex align-items-center gap-2 mt-4"
                        >
                            Talk to Our Team <FaArrowRight />
                        </a>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default SolutionOverview;
