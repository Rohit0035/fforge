
"use client";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
} from "reactstrap";

import {
    FiCheckCircle,
    FiZap,
} from "react-icons/fi";

const AdditionalInformation = ({ product }) => {
    if (!product) return null;

    const specifications = product.specifications || [];
    const keyFeatures = product.keyFeatures || [];

    if (
        !product.additionalInformation &&
        specifications.length === 0 &&
        keyFeatures.length === 0
    ) {
        return null;
    }

    return (
        <section className="py-4 bg-white">
            <Container>
                <Row>
                    {/* Additional Information */}
                    <Col lg="8" className="mb-2">
                        <Card className="border-0 shadow-sm h-100">
                            <CardBody className="p-4">
                                <h2 className="h4 fw-bold mb-3">
                                    Additional Information
                                </h2>

                                {product.additionalInformation && (
                                    <p className="mb-4 small">
                                        {product.additionalInformation}
                                    </p>
                                )}

                                {specifications.length > 0 && (
                                    <ul className="list-unstyled mb-0">
                                        {specifications.map(
                                            (spec, index) => (
                                                <li
                                                    key={index}
                                                    className="d-flex align-items-start mb-2"
                                                >
                                                    <FiCheckCircle
                                                        className="text-primary me-2 mt-1 flex-shrink-0"
                                                        size={17}
                                                    />

                                                    <span>
                                                        <strong>
                                                            {spec.label}:
                                                        </strong>{" "}
                                                        {spec.value}
                                                    </span>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                )}

                            </CardBody>
                        </Card>
                    </Col>

                    {/* Key Features */}
                    <Col lg="4" className="mb-2">
                        <Card className="border-0 shadow-sm h-100">
                            <CardBody className="p-4">
                                <h2 className="h5 fw-bold mb-4">
                                    Key Features
                                </h2>

                                {keyFeatures.length > 0 ? (
                                    keyFeatures.map((feature, index) => (
                                        <div
                                            key={index}
                                            className="d-flex align-items-start mb-3"
                                        >
                                            <FiZap
                                                className="text-primary me-3 mt-1 flex-shrink-0"
                                                size={21}
                                            />

                                            <div>
                                                <div className="fw-semibold">
                                                    {feature.title}
                                                </div>

                                                {feature.description && (
                                                    <small className="text-secondary">
                                                        {feature.description}
                                                    </small>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="small text-secondary">
                                        No key features available.
                                    </p>
                                )}
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default AdditionalInformation;
