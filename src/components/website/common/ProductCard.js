
"use client";

import React from "react";
import {
    Card,
    CardBody,
    Button,
    Row,
    Col,
} from "reactstrap";
import {
    FaWhatsapp,
    FaArrowRight,
} from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const ProductCard = ({ product }) => {
    const whatsappMessage = encodeURIComponent(
        `Hello, I am interested in ${product.brand} ${product.model} - ${product.name}. Please share the price and availability.`
    );

    return (
        <Card
            className="h-100 border rounded-3 shadow-sm overflow-hidden"
            data-aos="zoom-in"
        >
            {/* Product Image */}
            <Link
                href={`/product/${product.slug}`}
                className="text-decoration-none"
            >
                <div className="bg-light d-flex align-items-center justify-content-center p-2">
                    <Image
                        src={product.image}
                        alt={product.name}
                        className="img-fluid rounded-3"
                        width={100}
                        height={100}
                        style={{
                            height: "180px",
                            width: "100%",
                            objectFit: "contain",
                        }}
                    />
                </div>
            </Link>

            <CardBody className="d-flex flex-column p-3">

                {/* Product Details */}
                <Link
                    href="/product-detail"
                    className="text-decoration-none"
                >
                    <div className="d-flex align-items-center justify-content-between mb-1">
                        <span className="fw-semibold text-dark">
                            {product.brand}
                        </span>
                    </div>

                    <div className="text-secondary small mb-1">
                        {product.model}
                    </div>

                    <h6 className="fw-semibold mb-2 lh-base st-txt-o text-dark">
                        {product.name}
                    </h6>
                </Link>

                {/* Action Buttons */}
                <Row className="g-2 mt-auto">
                    <Col xs="9">
                        <Link
                            href="/product-detail"
                            className="text-decoration-none"
                        >
                            <Button
                                color="dark"
                                className="w-100 d-flex align-items-center justify-content-center gap-2"
                            >
                                Request Price
                                <FaArrowRight size={13} />
                            </Button>
                        </Link>
                    </Col>

                    <Col xs="3">
                        <Link
                            href={`https://wa.me/919999999999?text=${whatsappMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-100 h-100 d-flex align-items-center justify-content-center bg-success text-white fw-bold rounded-3"
                            aria-label="Contact on WhatsApp"
                        >
                            <FaWhatsapp
                                size={26}
                                className="gsap-blink"
                            />
                        </Link>
                    </Col>
                </Row>

            </CardBody>
        </Card>
    );
};

export default ProductCard;
