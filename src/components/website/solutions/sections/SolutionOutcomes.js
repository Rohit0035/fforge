
import React from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import {
    FaBullseye,
    FaChartLine,
    FaLightbulb,
    FaCheckCircle,
} from "react-icons/fa";
import SoutionImg from "@/assets/images/common/solution-img-com.jpg"
import Image from "next/image";

const icons = [FaBullseye, FaChartLine, FaLightbulb, FaCheckCircle];

const SolutionOutcomes = ({ data }) => {
    return (
        <section className="py-5 bg-light">
            <Container>
                <Row className="align-items-center g-4 g-xl-5">

                    {/* LEFT CONTENT */}
                    <Col lg="8">
                        <div className="mb-4" data-aos="zoom-in">
                            <span className="text-brand-gradient fw-bold small text-uppercase">
                                BUSINESS IMPACT
                            </span>

                            <h2 className="fw-bold mt-2">
                                Outcomes That Move Your Business Forward
                            </h2>

                            <p className="text-secondary mb-0">
                                Focus on meaningful improvements that support
                                stronger customer experiences and business growth.
                            </p>
                        </div>

                        <Row className="g-3">
                            {data.map((item, index) => {
                                const Icon = icons[index % icons.length];

                                return (
                                    <Col lg="4" md="4" key={item.title} data-aos="zoom-in">
                                        <Card className="h-100 border-0 shadow-sm rounded-4">
                                            <CardBody className="p-4">
                                                <div className="bg-brand-gradient  text-white rounded-3 d-inline-flex p-3 mb-3">
                                                    <Icon size={25} />
                                                </div>

                                                <h5 className="fw-bold">
                                                    {item.title}
                                                </h5>

                                                <p className="text-secondary mb-0 small">
                                                    {item.description}
                                                </p>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                );
                            })}
                        </Row>
                    </Col>

                    {/* RIGHT IMAGE */}
                    <Col lg="4" data-aos="zoom-in">
                        <div className="position-relative">
                            <Image
                                src={SoutionImg}
                                alt="Business growth and strategic outcomes"
                                className="img-fluid w-100 rounded-4 shadow"
                                style={{
                                    height: "450px",
                                    objectFit: "cover",
                                }}
                            />

                            <div className="position-absolute bottom-0 start-0 w-100 p-4">
                                <div className="bg-white rounded-4 p-4 shadow">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="bg-brand-gradient  text-white rounded-3 p-3">
                                            <FaChartLine size={26} />
                                        </div>

                                        <div>
                                            <h5 className="fw-bold mb-1">
                                                Built for Growth
                                            </h5>
                                            <p className="text-secondary small mb-0">
                                                Strategy. Performance. Results.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>

                </Row>
            </Container>
        </section>
    );
};

export default SolutionOutcomes;
