import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaArrowRight,
    FaBullhorn,
    FaLaptopCode,
    FaSearch,
    FaRobot,
    FaChartBar,
    FaHandshake,
} from "react-icons/fa";

const solutionIcons = [
    FaBullhorn,
    FaLaptopCode,
    FaSearch,
    FaRobot,
    FaChartBar,
    FaHandshake,
];

const IndustrySolutions = ({ data }) => {
    const solutions = data?.solutions || [];

    return (
        <section className="py-5 bg-white">
            <Container>
                <Row className="mb-4">
                    <Col lg={8} data-aos="zoom-in">
                        <span className="small fw-bold text-uppercase text-brand-gradient">
                            How We Help
                        </span>
                        <h2 className=" fw-bold mt-2" >
                            Growth Solutions for {data?.name}
                        </h2>
                        <p className="text-secondary mb-0">
                            Combining strategy, technology and marketing to help businesses
                            build stronger digital capabilities and achieve measurable results.
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    {solutions.map((item, index) => {
                        const Icon = solutionIcons[index % solutionIcons.length];

                        return (
                            <Col md={6} lg={4} key={index} data-aos="zoom-in">
                                <div className="h-100 p-4 rounded-4 border bg-white">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <div
                                            className="rounded-3 p-3 bg-brand-gradient"
                                            
                                        >
                                            <Icon size={24}  className="text-white"/>
                                        </div>
                                        <span className="fw-bold fs-5 text-secondary opacity-50">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <h5 className="fw-bold mb-3" style={{ color: "#09234B" }}>
                                        {item.title}
                                    </h5>

                                    <p className="text-secondary small mb-3">
                                        {item.description}
                                    </p>

                                    <span className="small fw-bold" style={{ color: "#0876C9" }}>
                                        Industry-focused solution <FaArrowRight className="ms-1" />
                                    </span>
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
};

export default IndustrySolutions;