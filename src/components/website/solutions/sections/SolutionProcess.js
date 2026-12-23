
import React from "react";
import { Container, Row, Col } from "reactstrap";
import { FaArrowRight } from "react-icons/fa";

const SolutionProcess = ({ data }) => {
    return (
        <section className="py-5 text-white" style={{ background: "#09234B" }}>
            <Container className="py-lg-5">
                <Row className="mb-5">
                    <Col lg="8" data-aos="zoom-in">
                        <span className="text-warning fw-bold small text-uppercase">
                            HOW WE WORK
                        </span>
                        <h2 className="display-6 fw-bold mt-2">
                            A Clear Process From Strategy to Results
                        </h2>
                        <p className="text-white-50 mb-0">
                            A structured approach that keeps every stage
                            aligned with your business objectives.
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    {data.map((item, index) => (
                        <Col lg="3" md="6" key={item.title} data-aos="zoom-in">
                            <div className="h-100 border border-white border-opacity-25 rounded-4 p-4">
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <span className="display-5 fw-bold text-warning">
                                        0{index + 1}
                                    </span>
                                    {index !== data.length - 1 && (
                                        <FaArrowRight className="text-warning" />
                                    )}
                                </div>

                                <h4 className="fw-bold">{item.title}</h4>
                                <p className="text-white-50 mb-0">
                                    {item.description}
                                </p>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default SolutionProcess;
