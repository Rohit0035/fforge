
import React from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import {
    FaArrowRight,
    FaLayerGroup,
    FaCheck,
} from "react-icons/fa";

const SolutionCapabilities = ({ data }) => {
    return (
        <section className="py-5">
            <Container>
                <Row className="align-items-end mb-4">
                    <Col lg="8" data-aos="zoom-in">
                        <span className="text-brand-gradient fw-bold small text-uppercase">
                            WHAT WE DELIVER
                        </span>
                        <h2 className="fw-bold mt-2">
                            Complete Capabilities. Connected Execution.
                        </h2>
                        <p className="text-secondary mb-0">
                            Bring the right strategy, expertise and execution
                            together to address your business priorities.
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    {data.map((item, index) => (
                        <Col lg="4" md="6" key={item.title} data-aos="zoom-in">
                            <div className="h-100 bg-light rounded-4 shadow-sm border-bottom border-5 border-info">
                                <Card className="border-0 bg-light">
                                    <CardBody className="p-4 ">
                                        <div className="d-flex align-items-center justify-content-between mb-4">
                                            <div className="bg-brand-gradient text-white rounded-3 p-3">
                                                <FaLayerGroup size={23} />
                                            </div>
                                            <span className="text-secondary fw-bold">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <h5 className="fw-bold">
                                            {item.title}
                                        </h5>

                                        <p className="text-secondary mb-3">
                                            {item.description}
                                        </p>

                                        <div className="text-primary small fw-bold">
                                            <FaCheck className="me-2" />
                                            Strategic execution
                                        </div>
                                    </CardBody>
                                </Card>
                            </div>

                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default SolutionCapabilities;
