
import React from "react";
import { Card, CardBody, Row, Col } from "reactstrap";
import {
    FaEnvelopeOpenText,
    FaBoxesStacked,
    FaStar,
    FaUsers,
} from "react-icons/fa6";

const StatsCounter = ({ stats = {}, loading = false }) => {
    const cards = [
        {
            title: "New enquiries",
            value: stats.newEnquiries ?? 0,
            subtitle: "Current enquiries",
            icon: FaEnvelopeOpenText,
        },
        {
            title: "Products",
            value: stats.totalProducts ?? 0,
            subtitle: "Total products",
            icon: FaBoxesStacked,
        },
        {
            title: "Average rating",
            value: `${Number(stats.averageRating ?? 0).toFixed(1)} / 5`,
            subtitle: "Average customer rating",
            icon: FaStar,
        },
        {
            title: "Unique visitors",
            value: stats.uniqueVisitors ?? 0,
            subtitle: "Total unique browsers",
            icon: FaUsers,
        },
    ];

    return (
        <section className="pt-3 pb-0">
            <div className="container">
                <Row>
                    {cards.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <Col
                                xs="6"
                                sm="6"
                                xl="3"
                                className="mb-2"
                                key={stat.title}
                            >
                                <Card className="border-0 shadow-sm rounded-4 h-100">
                                    <CardBody className="p-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <div
                                                className="gradient-bg text-white rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                style={{
                                                    width: 45,
                                                    height: 45,
                                                }}
                                            >
                                                <Icon size={18} />
                                            </div>

                                            <div className="flex-grow-1 overflow-hidden">
                                                <div className="fw-bold mb-1">
                                                    {stat.title}
                                                </div>

                                                <h3 className="text-dark fw-bold mb-0">
                                                    {loading ? (
                                                        <span className="placeholder col-5" />
                                                    ) : (
                                                        stat.value
                                                    )}
                                                </h3>

                                                <small className="text-muted">
                                                    {stat.subtitle}
                                                </small>
                                            </div>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            </div>
        </section>
    );
};

export default StatsCounter;
