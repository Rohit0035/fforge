
import React from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import {
    FaBullseye,
    FaChartLine,
    FaLightbulb,
    FaCheckCircle,
} from "react-icons/fa";

const icons = [FaBullseye, FaChartLine, FaLightbulb, FaCheckCircle];

const SolutionOutcomes = ({ data }) => {
    return (
        <section className="py-5 bg-light">
            <Container className="py-lg-4">
                <Row className="mb-5">
                    <Col lg="7" data-aos="zoom-in">
                        <span className="text-primary fw-bold small text-uppercase">
                            BUSINESS IMPACT
                        </span>
                        <h2 className="display-6 fw-bold mt-2">
                            Outcomes That Move Your Business Forward
                        </h2>
                        <p className="text-secondary mb-0">
                            Focus on meaningful improvements that support
                            stronger customer experiences and business growth.
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    {data.map((item, index) => {
                        const Icon = icons[index % icons.length];

                        return (
                            <Col lg="3" md="6" key={item.title} data-aos="zoom-in">
                                <Card className="h-100 border-0 shadow-sm rounded-4">
                                    <CardBody className="p-4">
                                        <div className="bg-primary bg-opacity-10 text-primary rounded-3 d-inline-flex p-3 mb-4">
                                            <Icon size={25} />
                                        </div>

                                        <h5 className="fw-bold">
                                            {item.title}
                                        </h5>

                                        <p className="text-secondary mb-0">
                                            {item.description}
                                        </p>
                                    </CardBody>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
};

export default SolutionOutcomes;
