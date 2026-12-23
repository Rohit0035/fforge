import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaArrowRight,
    FaCheckCircle,
    FaChartLine,
    FaRocket,
} from "react-icons/fa";

const IndustryOpportunities = ({ data }) => {
    const opportunities = data?.opportunities || [];

    return (
        <section className="py-5 text-white bg-dark-st" >
            <Container>
                <Row className="align-items-center gy-5">
                    <Col lg={5} data-aos="zoom-in">
                        <span className="small fw-bold text-uppercase text-brand-gradient">
                            Beyond the Challenges
                        </span>

                        <h2 className=" text-white fw-bold mt-3 mb-4">
                            Unlock New Growth Opportunities
                        </h2>

                        <p className="text-white">
                            The {data?.name} industry continues to evolve. With the right
                            combination of digital strategy, marketing and technology,
                            businesses can discover new ways to compete and grow.
                        </p>

                        <div className="d-flex align-items-center gap-3 mt-4">
                            <div
                                className="rounded-3 p-3 bg-info"
                                
                            >
                                <FaRocket size={28} className="text-white" />
                            </div>
                            <div>
                                <h6 className="fw-bold mb-1 text-white">Build Your Growth Roadmap</h6>
                                <p className="small text-white mb-0">
                                    Turn opportunities into actionable strategies.
                                </p>
                            </div>
                        </div>
                    </Col>

                    <Col lg={7} data-aos="zoom-in">
                        <div
                            className="p-4 rounded-4"
                            style={{
                                background: "#123967",
                                border: "1px solid rgba(255,255,255,.12)",
                            }}
                        >
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <h4 className="fw-bold mb-0 text-white">Where Growth Can Begin</h4>
                            </div>

                            <Row className="g-3">
                                {opportunities.map((item, index) => (
                                    <Col sm={6} key={index}>
                                        <div
                                            className="h-100 rounded-3 p-3 d-flex gap-2 align-items-start"
                                            style={{ background: "rgba(255,255,255,.06)" }}
                                        >
                                            <FaCheckCircle
                                                className="mt-1 flex-shrink-0 text-info"
                                                
                                            />
                                            <span className="text-white small">{item}</span>
                                        </div>
                                    </Col>
                                ))}
                            </Row>

                            <div className="mt-4 pt-3 border-top border-secondary">
                                <span className="fw-semibold text-white">
                                    Explore your next growth opportunity
                                    <FaArrowRight className="ms-2" />
                                </span>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default IndustryOpportunities;