
import React from "react";
import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import { FaArrowRight, FaComments } from "react-icons/fa";

const SolutionCTA = ({ title }) => {
    return (
        <section className="py-5 ">
            <Container className="py-lg-4">
                <div
                    className="rounded-4 p-4 p-lg-5 text-white bg-brand-gradient"
                    data-aos="zoom-in"
                >
                    <Row className="align-items-center g-4">
                        <Col lg="8">
                            <div className="d-flex align-items-center gap-2 text-white fw-bold small mb-2">
                                LET'S BUILD YOUR NEXT GROWTH OPPORTUNITY
                            </div>

                            <h2 className=" text-white fw-bold mb-2">
                                Ready to Move Your Business Forward?
                            </h2>

                            <p className="text-white mb-0">
                                Let's discuss how our {title.toLowerCase()}
                                can support your goals with a clear and
                                practical growth strategy.
                            </p>
                        </Col>

                        <Col lg="4" className="text-lg-end">
                            <Button
                                tag={Link}
                                href="/contact/"
                                color="light"
                                className="text-dark fw-bold px-4 py-3"
                            >
                                Let's Talk <FaArrowRight className="ms-2" />
                            </Button>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
};

export default SolutionCTA;
