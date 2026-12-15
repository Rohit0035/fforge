import React from "react";
import { Row, Col } from "reactstrap";
import {
    FaShieldAlt,
    FaTruck,
    FaHeadset,
} from "react-icons/fa";

const HeroFeatures = () => {
    return (
        <Row className="mt-2 g-3">
            <Col xs="6" md="3">
                <div className="d-flex align-items-center gap-2 border-end ">
                    <FaShieldAlt
                        className="text-white gsap-blink flex-shrink-0"
                        size={23}
                    />
                    <span
                        className="text-white"
                        style={{ fontSize: "12px" }}
                    >
                        Trusted
                        <br />
                        Brands
                    </span>
                </div>
            </Col>

            <Col xs="6" md="3">
                <div className="d-flex align-items-center gap-2 border-end">
                    <FaTruck
                        className="text-white gsap-blink flex-shrink-0"
                        size={23}
                    />
                    <span
                        className="text-white"
                        style={{ fontSize: "12px" }}
                    >
                        Fast &amp; Reliable
                        <br />
                        Delivery
                    </span>
                </div>
            </Col>

            <Col xs="6" md="3">
                <div className="d-flex align-items-center gap-2 border-end">
                    <FaHeadset
                        className="text-white gsap-blink flex-shrink-0"
                        size={23}
                    />
                    <span
                        className="text-white"
                        style={{ fontSize: "12px" }}
                    >
                        Expert
                        <br />
                        Support
                    </span>
                </div>
            </Col>

            <Col xs="6" md="3">
                <div className="d-flex align-items-center gap-2">
                    <FaShieldAlt
                        className="text-white gsap-blink flex-shrink-0"
                        size={23}
                    />
                    <span
                        className="text-white"
                        style={{ fontSize: "12px" }}
                    >
                        Secure
                        <br />
                        Transactions
                    </span>
                </div>
            </Col>
        </Row>
    );
};

export default HeroFeatures;
