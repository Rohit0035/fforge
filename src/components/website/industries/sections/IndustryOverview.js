import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaArrowRight,
    FaBuilding,
    FaBullseye,
    FaChartPie,
    FaLightbulb,
} from "react-icons/fa";

const IndustryOverview = ({ data }) => {
    const overview = data?.overview || {};

    return (
        <section className="py-5 bg-white">
            <Container>
                <Row className="align-items-center gy-4">
                    <Col lg={7} data-aos="zoom-in">
                        <span className="text-uppercase fw-bold small text-brand-gradient">
                            {overview.eyebrow || "Industry Overview"}
                        </span>

                        <h2 className="fw-bold mt-3 mb-2" style={{ color: "#09234B" }}>
                            {overview.title || `Driving Growth in ${data?.name}`}
                        </h2>

                        <p className="text-secondary ">
                            {overview.description}
                        </p>

                        <div
                            className="p-4 rounded-3 mt-4 bg-light border-start border-info border-3">
                            <h5 className="fw-bold mb-2">
                                Our Industry Focus
                            </h5>
                            <p className="text-secondary mb-0">
                                {overview.highlight}
                            </p>
                        </div>
                    </Col>

                    <Col lg={5} data-aos="zoom-in">
                        <div className="p-4 p-lg-5 rounded-4" style={{ background: "#09234B" }}>
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div
                                    className="rounded-3 p-3 bg-brand-gradient"
                                >
                                    <FaBuilding size={25} className="text-white" />
                                </div>
                                <div>
                                    <span className="small text-white">INDUSTRY</span>
                                    <h4 className="text-white fw-bold mb-0">{data?.name}</h4>
                                </div>
                            </div>

                            {[
                                { icon: FaBullseye, title: "Business Strategy", text: "Aligning marketing with business goals." },
                                { icon: FaLightbulb, title: "Digital Innovation", text: "Building modern digital experiences." },
                                { icon: FaChartPie, title: "Measurable Growth", text: "Turning insights into better decisions." },
                            ].map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={index}
                                        className="d-flex gap-3 align-items-start border-top border-secondary py-3"
                                    >
                                        <Icon size={22} className="mt-1 flex-shrink-0 text-st" />
                                        <div>
                                            <h6 className="text-white fw-bold mb-1">{item.title}</h6>
                                            <p className="text-white small mb-0">{item.text}</p>
                                        </div>
                                    </div>
                                );
                            })}

                            <div className="text-end mt-2">
                                <span className="small fw-semibold text-st" >
                                    Explore What's Possible <FaArrowRight className="ms-1" />
                                </span>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default IndustryOverview;