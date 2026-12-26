
import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaSearch,
    FaBullseye,
    FaCogs,
    FaChartLine,
} from "react-icons/fa";

const defaultIcons = [
    <FaSearch />,
    <FaBullseye />,
    <FaCogs />,
    <FaChartLine />,
];

const ServiceProcess = ({
    label = "WHAT'S INCLUDED",
    title = "What we handle for you",
    description,
    steps = [],
}) => {
    return (
        <section className="py-5 bg-brand-gradient rounded-top-5">
            <Container>

                {/* Heading */}
                <div className="mb-4 text-center">
                    <span className="fw-bold text-uppercase small text-white">
                        {label}
                    </span>

                    <h2 className="fw-bold mt-1 text-white mb-0">
                        {title}
                    </h2>

                    {description && (
                        <p className="mt-2 mb-0 text-white">
                            {description}
                        </p>
                    )}
                </div>

                {/* Cards */}
                <Row className="g-3 mx-lg-3">
                    {steps.map((step, index) => {
                        const Icon =
                            step.icon ||
                            defaultIcons[index % defaultIcons.length];

                        return (
                            <Col
                                xs="12"
                                sm="6"
                                lg="3"
                                key={index}
                                data-aos="zoom-in"
                            >
                                <div className="h-100 p-4 bg-white bg-opacity-75 rounded-4 d-flex flex-column">

                                    <div className="text-center mb-2 text-primary fs-2">
                                        {Icon}
                                    </div>

                                    <h5 className="text-dark fw-bold mb-2 text-center">
                                        {step.title}
                                    </h5>

                                    <p className="text-dark mb-0 text-center">
                                        {step.description}
                                    </p>

                                </div>
                            </Col>
                        );
                    })}
                </Row>

            </Container>
        </section>
    );
};

export default ServiceProcess;
