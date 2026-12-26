
import React from "react";
import { Container, Row, Col } from "reactstrap";
import { FaBullseye, FaLightbulb, FaChartLine } from "react-icons/fa";

const defaultIcons = [
    <FaBullseye size={22} />,
    <FaLightbulb size={22} />,
    <FaChartLine size={22} />,
];

const ServiceOverview = ({
    label = "Service Overview",
    title,
    description,
    cards = [],
}) => {
    return (
        <section className="py-5">
            <Container>

                {/* Overview Heading */}
                <Row className="align-items-center g-4 mb-2">

                    <Col lg="6" data-aos="zoom-in">
                        <span className="badge badge-light text-brand-gradient fw-bold text-uppercase small pill-rounded">
                            {label}
                        </span>

                        <h2 className="fw-bold mt-1">
                            {title}
                        </h2>
                    </Col>

                    <Col lg="6" data-aos="zoom-in">
                        <p className="text-secondary mb-0">
                            {description}
                        </p>
                    </Col>

                </Row>

                <Row className="g-4">
                    {cards.map((card, index) => {
                        const Icon = card.icon || defaultIcons[index % defaultIcons.length];

                        return (
                            <Col md="4" key={index} data-aos="zoom-in">
                                <div className="border rounded-4 p-4 h-100 bg-light">

                                    <span className="mb-3 d-inline-block text-st">
                                        {Icon}
                                    </span>

                                    <h5 className="fw-bold">
                                        {card.title}
                                    </h5>

                                    <p className="text-secondary mb-0 small">
                                        {card.description}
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

export default ServiceOverview;
