
"use client";

import { useState } from "react";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    ListGroup,
    ListGroupItem,
} from "reactstrap";

import {
    FiCheck,
    FiCircle,
    FiArrowRight,
    FiChevronUp,
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import {
    Thumbs,
    FreeMode,
    Navigation,
} from "swiper/modules";

import Lightbox from "yet-another-react-lightbox";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "yet-another-react-lightbox/styles.css";

import Proimg1 from "@/assets/images/pro-1.webp";
import { FaStar } from "react-icons/fa";
import Link from "next/link";

const ProductInfo = ({ product }) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    if (!product) return null;

    const images =
        product.productImages?.length > 0
            ? product.productImages
            : product.thumbnails?.length > 0
                ? product.thumbnails
                : [Proimg1.src];

    const lightboxSlides = images.map((image) => ({
        src: image,
    }));

    const openLightbox = (index) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    const requestQuote = () => {
        window.location.href = `/contact?product=${encodeURIComponent(
            product.name
        )}&sku=${encodeURIComponent(product.sku || "")}`;
    };

    return (
        <section className="pb-5 pt-3 bg-white">
            <Container>
                <Row>
                    {/* Product Images */}
                    <Col lg="5" className="mb-3">
                        <div
                            className="sticky-top p-2"
                            style={{ top: "120px" }}
                        >
                            <Swiper
                                modules={[Thumbs]}
                                thumbs={{
                                    swiper:
                                        thumbsSwiper &&
                                            !thumbsSwiper.destroyed
                                            ? thumbsSwiper
                                            : null,
                                }}
                                spaceBetween={10}
                                className="mb-3"
                            >
                                {images.map((image, index) => (
                                    <SwiperSlide key={index}>
                                        <div
                                            className="d-flex align-items-center justify-content-center bg-light rounded-3"
                                            style={{
                                                height: "300px",
                                                cursor: "zoom-in",
                                            }}
                                            onClick={() =>
                                                openLightbox(index)
                                            }
                                        >
                                            <img
                                                src={image}
                                                alt={`${product.name} - ${index + 1}`}
                                                className="img-fluid rounded-3 p-3"
                                                style={{
                                                    maxHeight: "300px",
                                                    maxWidth: "100%",
                                                    objectFit: "contain",
                                                }}
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Thumbnail Images */}
                            <Swiper
                                onSwiper={setThumbsSwiper}
                                modules={[
                                    FreeMode,
                                    Navigation,
                                ]}
                                navigation
                                spaceBetween={10}
                                slidesPerView={4}
                                freeMode
                                watchSlidesProgress
                            >
                                {images.map((image, index) => (
                                    <SwiperSlide key={index}>
                                        <div
                                            className="border rounded p-2 bg-light"
                                            style={{
                                                height: "75px",
                                                cursor: "pointer",
                                            }}
                                        >
                                            <img
                                                src={image}
                                                alt={`${product.name} thumbnail ${index + 1}`}
                                                className="img-fluid w-100 h-100 rounded-3"
                                                style={{
                                                    objectFit: "contain",
                                                }}
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </Col>

                    {/* Product Details */}
                    <Col lg="4" data-aos="zoom-in">
                        <div className="mb-4">
                            <span className="text-primary small fw-semibold">
                                {product.brand}
                            </span>

                            <h1 className="h3 fw-bold text-dark mb-2">
                                {product.name}
                            </h1>

                            {/* Product Rating */}
                            <Link href="#reviews">
                                <div className="d-flex align-items-center gap-2 mb-2">
                                    <div className="text-warning">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <FaStar size={14} />
                                        ))}
                                    </div>
                                    <span className="text-muted small">4.5 (128 Reviews)</span>
                                </div>
                            </Link>
                            
                            <p className="mb-3">
                                {product.shortDescription}
                            </p>

                            {product.sku && (
                                <p className="small mb-2">
                                    <strong>SKU:</strong> {product.sku}
                                </p>
                            )}

                            {product.reference && (
                                <p className="small mb-2">
                                    <strong>Reference:</strong>{" "}
                                    {product.reference}
                                </p>
                            )}

                            {product.oemReference && (
                                <p className="small mb-2">
                                    <strong>OEM Reference:</strong>{" "}
                                    {product.oemReference}
                                </p>
                            )}
                        </div>

                        {/* Price */}
                        {product.price !== null &&
                            product.price !== undefined && (
                                <div className="mb-4">
                                    <h3 className="h4 fw-bold text-primary">
                                        {new Intl.NumberFormat("en-US", {
                                            style: "currency",
                                            currency: "EUR",
                                        }).format(product.price)}
                                    </h3>
                                </div>
                            )}

                        {/* Condition */}
                        <div className="mb-4">
                            <label className="fw-medium mb-2 d-block">
                                Condition
                            </label>

                            <span className="badge bg-light text-dark border px-3 py-2">
                                {product.condition || "NEW"}
                            </span>
                        </div>

                        {/* Specifications */}
                        <div className="border-top mt-4 pt-3">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h2 className="h5 mb-0 fw-bold">
                                    Specifications
                                </h2>
                                <FiChevronUp size={18} />
                            </div>

                            <ListGroup flush className="small">
                                <ListGroupItem className="px-0 d-flex justify-content-between">
                                    <span>Brand</span>
                                    <span className="fw-medium">
                                        {product.brand || "-"}
                                    </span>
                                </ListGroupItem>

                                <ListGroupItem className="px-0 d-flex justify-content-between">
                                    <span>SKU</span>
                                    <span className="fw-medium">
                                        {product.sku || "-"}
                                    </span>
                                </ListGroupItem>

                                {product.specifications?.map(
                                    (spec, index) => (
                                        <ListGroupItem
                                            key={index}
                                            className="px-0 d-flex justify-content-between gap-3"
                                        >
                                            <span>{spec.label}</span>
                                            <span className="fw-medium text-end">
                                                {spec.value}
                                            </span>
                                        </ListGroupItem>
                                    )
                                )}
                            </ListGroup>
                        </div>

                        <div className="mt-4">
                            <Button
                                color="primary"
                                onClick={requestQuote}
                            >
                                Get Your Quote
                            </Button>
                        </div>
                    </Col>

                    {/* Availability / Factory Sealed */}
                    <Col lg="3" className="mt-4 mt-lg-0">
                        {product.factorySealed && (
                            <Card
                                className="border rounded-3 mb-3 shadow-sm"
                                data-aos="zoom-in"
                            >
                                <CardBody>
                                    <span className="px-3 py-2 bg-success rounded-pill small text-white">
                                        <FiCheck className="me-1" />
                                        FACTORY-SEALED
                                    </span>

                                    {product.sealedDescription?.length > 0 && (
                                        <ListGroup flush className="mt-3">
                                            {product.sealedDescription.map(
                                                (description, index) => (
                                                    <ListGroupItem
                                                        key={index}
                                                        className="px-0 border-0 py-1 small"
                                                    >
                                                        <FiCheck className="text-success me-2" />
                                                        {description}
                                                    </ListGroupItem>
                                                )
                                            )}
                                        </ListGroup>
                                    )}

                                    <hr />

                                    <small>
                                        {product.warranty ||
                                            "Factory-sealed product."}
                                    </small>
                                </CardBody>
                            </Card>
                        )}

                        <Card className="border rounded-3 mb-3 shadow-sm">
                            <CardBody>
                                <div className="d-flex align-items-center mb-2">
                                    <FiCircle
                                        size={10}
                                        fill="currentColor"
                                        className="text-success me-2"
                                    />

                                    <strong className="text-success">
                                        {product.availability ||
                                            "Availability on request"}
                                    </strong>
                                </div>

                                {product.leadTime && (
                                    <p className="small text-secondary mb-2">
                                        Lead time: {product.leadTime}
                                    </p>
                                )}

                                {product.shipping && (
                                    <p className="small text-secondary mb-3">
                                        Shipping: {product.shipping}
                                    </p>
                                )}

                                <Button
                                    color="primary"
                                    size="sm"
                                    onClick={requestQuote}
                                >
                                    Request a quote
                                </Button>
                            </CardBody>
                        </Card>

                        <Card className="border rounded-3 shadow-sm">
                            <CardBody>
                                <h3 className="h6 fw-bold">
                                    Looking for something specific?
                                </h3>

                                <p className="small mb-2">
                                    We source virtually any network part
                                    worldwide. Send us your request and
                                    we reply fast.
                                </p>

                                <a
                                    href="/contact"
                                    className="text-primary fw-semibold text-decoration-none"
                                >
                                    Contact us
                                    <FiArrowRight
                                        className="ms-1"
                                        size={15}
                                    />
                                </a>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>

            <Lightbox
                open={lightboxOpen}
                close={() => setLightboxOpen(false)}
                index={lightboxIndex}
                slides={lightboxSlides}
            />
        </section>
    );
};

export default ProductInfo;
