
"use client";

import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaCloud,
    FaHeadset,
    FaNetworkWired,
    FaArrowRight,
    FaCheck,
    FaPlus,
} from "react-icons/fa6";

import Link from "next/link";
import api from "@/utils/axios";

import "../../../assets/styles/itservices.css";

const iconMap = {
    cloud: FaCloud,
    support: FaHeadset,
    network: FaNetworkWired,
};

const colors = ["#f59e0b", "#fb923c", "#f59e0b"];

const ITServices = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchServices = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/website/services");

                if (response.data.success) {
                    setServices(response.data.services || []);
                } else {
                    setServices([]);
                }
            } catch (err) {
                console.error("Error fetching services:", err);
                setError("Unable to load services. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    return (
        <section className="it-services-section py-4">
            <Container>
                <Row className="mb-3">
                    <Col lg="8">
                        <div className="badge badge-primary mb-2">
                            WHAT WE DO
                        </div>

                        <h2 className="it-services-title mb-1">
                            Full-Spectrum <span className="text-st">IT Services</span>
                            <br />
                            for Modern Business
                        </h2>

                        <p className="mt-2 mb-1">
                            From cloud platforms to managed support and
                            network infrastructure, Alpha Edge delivers the
                            technology backbone your business needs to move
                            faster and stay secure.
                        </p>
                    </Col>
                </Row>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : error ? (
                    <p className="text-danger text-center py-4">{error}</p>
                ) : services.length === 0 ? (
                    <p className="text-center py-4">No services available.</p>
                ) : (
                    <Row>
                        {services.map((service, index) => {
                            const Icon = iconMap[service.icon] || FaNetworkWired;
                            const accent = colors[index % colors.length];

                            return (
                                <Col
                                    key={service._id}
                                    lg="4"
                                    md="6"
                                    className="mb-2"
                                >
                                    <div className="service-flip">
                                        <div className="service-flip-inner">

                                            {/* FRONT */}
                                            <div className="service-face service-front">
                                                <div className="service-number">
                                                    {service.serviceNumber}
                                                </div>

                                                <div
                                                    className="service-icon st-bg"
                                                    style={{
                                                        "--accent": accent,
                                                    }}
                                                >
                                                    <Icon size={25} />
                                                </div>

                                                <div className="small test-st">
                                                    IT SOLUTION
                                                </div>

                                                <h3 className="service-card-title">
                                                    {service.title}
                                                </h3>

                                                <p className="service-card-description">
                                                    {service.shortDescription}
                                                </p>

                                                <div className="service-card-bottom">
                                                    <span>Explore service</span>

                                                    <span className="service-arrow">
                                                        <FaArrowRight />
                                                    </span>
                                                </div>

                                                <div className="service-corner-icon">
                                                    <FaPlus />
                                                </div>
                                            </div>

                                            {/* BACK */}
                                            <div
                                                className="service-face service-back"
                                                style={{
                                                    "--accent": accent,
                                                }}
                                            >
                                                <div className="service-back-top">
                                                    <span>
                                                        {service.serviceNumber}
                                                    </span>

                                                    <span className="service-back-icon">
                                                        <Icon />
                                                    </span>
                                                </div>

                                                <h3 className="service-back-title">
                                                    {service.title}
                                                </h3>

                                                <p className="service-back-description">
                                                    {service.shortDescription}
                                                </p>

                                                <div className="service-features">
                                                    {(service.features || []).map(
                                                        (feature, featureIndex) => (
                                                            <div
                                                                key={`${service._id}-${featureIndex}`}
                                                                className="service-feature"
                                                            >
                                                                <span>
                                                                    <FaCheck />
                                                                </span>

                                                                {feature}
                                                            </div>
                                                        )
                                                    )}
                                                </div>

                                                <Link
                                                    href={`/services/${service.slug}`}
                                                    className="btn btn-primary rounded-pill service-back-button"
                                                >
                                                    Learn More
                                                    <FaArrowRight />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            );
                        })}
                    </Row>
                )}
            </Container>
        </section>
    );
};

export default ITServices;
