import React from "react";
import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import {
    FaArrowRight,
    FaExternalLinkAlt,
    FaChartLine,
    FaBullseye,
    FaLightbulb,
    FaCheckCircle,
    FaGlobe,
    FaRocket,
} from "react-icons/fa";

const IndustryHero = ({ data }) => {
    const points = data?.hero?.points || [];

    return (
        <section className="py-5 text-white bg-dark-st">
            <Container>
                <Row className="align-items-center gy-5">
                    <Col lg={7} data-aos="zoom-in">
                        <span
                            className="d-inline-block rounded-pill px-2 small py-1 mb-2 fw-semibold bg-brand-gradient">
                            {data?.hero?.eyebrow || data?.category}
                        </span>

                        <h2 className=" text-white fw-bold mb-2">
                            {data?.hero?.title || `${data?.name} Marketing & Business Growth`}
                        </h2>

                        <p className="text-white mb-3">
                            {data?.hero?.description}
                        </p>

                        <div className="d-flex flex-wrap gap-3 mb-4">
                            <Button
                                tag={Link}
                                href="/contact/"
                                className="border-0 btn btn-primary fw-semibold"
                            >
                                Discuss Your Project <FaArrowRight className="ms-2" />
                            </Button>

                            <Button
                                tag={Link}
                                href="/services/"
                                outline
                                color="light"
                                className="btn btn-light fw-semibold text-dark d-none d-sm-block"
                            >
                                Explore Our Services
                            </Button>
                        </div>

                        <div className="d-flex flex-wrap gap-3">
                            {points.map((point, index) => (
                                <span key={index} className="small text-white">
                                    <FaCheckCircle className="me-2 text-st" />
                                    {typeof point === "string" ? point : point.title}
                                </span>
                            ))}
                        </div>
                    </Col>

                    <Col lg={5} data-aos="zoom-in">
                        <div
                            className="rounded-4 p-4 shadow-lg"
                            style={{
                                background: "linear-gradient(145deg,#123967,#071A36)",
                                border: "1px solid rgba(255,255,255,.15)",
                            }}
                        >
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <div>
                                    <span className="small text-white">INDUSTRY GROWTH</span>
                                    <h4 className="fw-bold mt-2 mb-0 text-white">Growth Framework</h4>
                                </div>
                                <div
                                    className="rounded-3 p-3 text-info"

                                >
                                    <FaChartLine size={25} />
                                </div>
                            </div>

                            <div className="row g-3">
                                {[
                                    { icon: FaBullseye, title: "Strategy", text: "Clear growth direction" },
                                    { icon: FaLightbulb, title: "Innovation", text: "Smarter digital solutions" },
                                    { icon: FaGlobe, title: "Visibility", text: "Reach the right audience" },
                                    { icon: FaRocket, title: "Performance", text: "Measurable business impact" },
                                ].map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <div className="col-6" key={index}>
                                            <div
                                                className="h-100 rounded-3 p-3"
                                                style={{ background: "rgba(255,255,255,.07)" }}
                                            >
                                                <Icon size={23} className="text-info" />
                                                <h6 className="fw-bold mt-3 text-white mb-1">{item.title}</h6>
                                                <p className="small text-white mb-0">{item.text}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="border-top border-secondary mt-4 pt-3 d-flex justify-content-between align-items-center">
                                <span className="small text-white">Forge Growth. Engineer Success.</span>
                                <FaExternalLinkAlt className="text-info" />
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default IndustryHero;