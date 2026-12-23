import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaExclamationCircle,
    FaChartLine,
    FaUsers,
    FaBullseye,
    FaCogs,
} from "react-icons/fa";

const challengeIcons = [
    FaChartLine,
    FaUsers,
    FaBullseye,
    FaCogs,
];

const IndustryChallenges = ({ data }) => {
    const challenges = data?.challenges || [];

    return (
        <section className="py-5 bg-light">
            <Container>
                <Row className="align-items-end mb-4 gy-3">
                    <Col lg={8} data-aos="zoom-in">
                        <span className="small fw-bold text-uppercase text-brand-gradient">
                            Understanding the Landscape
                        </span>
                        <h2 className="fw-bold mt-2 mb-0">
                            Challenges Facing the {data?.name} Industry
                        </h2>
                    </Col>

                    <Col lg={4} data-aos="zoom-in">
                        <p className="text-secondary mb-0">
                            Recognising industry barriers is the first step towards building
                            stronger strategies and sustainable growth.
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    {challenges.map((item, index) => {
                        const Icon = challengeIcons[index % challengeIcons.length];

                        return (
                            <Col md={6} lg={3} key={index} data-aos="zoom-in">
                                <div
                                    className="h-100 p-4 rounded-4 bg-white shadow-sm border-top border-info border-3"
                                    
                                >
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <div
                                            className="rounded-3 p-3 bg-brand-gradient"
                                        >
                                            <Icon size={23}  className="text-white"/>
                                        </div>
                                        <span className="fw-bold fs-4 text-info">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <h5 className="fw-bold mb-3">
                                        {item.title}
                                    </h5>

                                    <p className="text-secondary mb-0 small">
                                        {item.description}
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

export default IndustryChallenges;