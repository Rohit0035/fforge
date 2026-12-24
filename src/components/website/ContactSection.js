
"use client";

import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
} from "reactstrap";

import {
    FaArrowRight,
    FaExternalLinkAlt,
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaLinkedinIn,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaCheckCircle,
    FaRegClock,
    FaComments,
    FaPaperPlane,
    FaGlobe,
    FaHeadset,
} from "react-icons/fa";
import ContactForm from "@/components/website/common/ContactForm";

const ContactSection = () => {
    const initialFormData = {
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        budget: "",
        message: "",
    };

    const [formData, setFormData] = useState(initialFormData);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Contact Form Submission:", formData);

        setSubmitted(true);

        // Connect your API or email service here.
    };

    const handleReset = () => {
        setFormData(initialFormData);
        setSubmitted(false);
    };

    return (
        <section className="py-5 bg-light overflow-hidden">
            <Container className="">

                {/* Section Heading */}
                <Row className="align-items-end mb-3">
                    <Col lg="7" data-aos="zoom-in">
                        <span className="d-inline-flex align-items-center gap-2 rounded-pill bg-light px-3 py-2 text-brand-gradient fw-semibold small mb-3">
                            <span className="bg-warning rounded-circle p-1"></span>
                            LET'S BUILD SOMETHING GREAT
                        </span>

                        <h2 className="fw-bold text-dark mb-3">
                            Have a Vision?
                            <span className="d-block text-primary">
                                Let's Make It Happen.
                            </span>
                        </h2>
                    </Col>

                    <Col lg="5" data-aos="zoom-in">
                        <p className="text-secondary mb-2">
                            Have a business challenge or an ambitious growth
                            goal? Let's connect and explore how FFORGE360 can
                            help turn your vision into measurable results.
                        </p>
                    </Col>
                </Row>

                {/* Main Contact Layout */}
                <Row className="g-0 rounded-4 overflow-hidden shadow-lg border">

                    {/* Left Contact Information */}
                    <Col lg="5" className="bg-primary text-white p-4 p-lg-5">
                        <div className="d-flex flex-column h-100">

                            <div>
                                <span className="badge rounded-pill bg-brand-gradient text-whit px-3 py-2 mb-2">
                                    START A CONVERSATION
                                </span>

                                <h3 className="fw-bold text-white mb-3 mt-2">
                                    Let's Talk About
                                    <span className="d-block text-brand-gradient">
                                        Your Growth.
                                    </span>
                                </h3>

                                <p className="text-white mb-5">
                                    Great businesses start with great
                                    conversations. Tell us what you want to
                                    achieve, and let's build a strategy that
                                    moves your business forward.
                                </p>
                            </div>

                            {/* Contact Details */}
                            <div className="d-flex flex-column gap-4 mb-5">

                                <div className="d-flex align-items-start gap-3">
                                    <div className="bg-brand-gradient rounded-3 p-3">
                                        <FaEnvelope className="text-white fs-5" />
                                    </div>

                                    <div>
                                        <small className="text-white-50 d-block mb-1">
                                            EMAIL US
                                        </small>

                                        <a
                                            href="mailto:hello@fforge360.com"
                                            className="text-white text-decoration-none fw-semibold"
                                        >
                                            hello@fforge360.com
                                        </a>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="bg-brand-gradient rounded-3 p-3">
                                        <FaPhoneAlt className="text-white fs-5" />
                                    </div>

                                    <div>
                                        <small className="text-white-50 d-block mb-1">
                                            CALL US
                                        </small>

                                        <a
                                            href="tel:+910000000000"
                                            className="text-white text-decoration-none fw-semibold"
                                        >
                                            +91 00000 00000
                                        </a>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="bg-brand-gradient rounded-3 p-3">
                                        <FaMapMarkerAlt className="text-white fs-5" />
                                    </div>

                                    <div>
                                        <small className="text-white-50 d-block mb-1">
                                            OUR LOCATION
                                        </small>

                                        <p className="text-white fw-semibold mb-0">
                                            Bengaluru, Karnataka, India
                                        </p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3">
                                    <div className="bg-brand-gradient rounded-3 p-3">
                                        <FaRegClock className="text-white fs-5" />
                                    </div>

                                    <div>
                                        <small className="text-white-50 d-block mb-1">
                                            WORKING HOURS
                                        </small>

                                        <p className="text-white fw-semibold mb-0">
                                            Monday – Friday, 9 AM – 6 PM
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* Social Links */}
                            <div className="mt-auto">
                                <hr className="border-secondary opacity-50 mb-4" />

                                <p className="text-white small fw-semibold mb-3">
                                    CONNECT WITH US
                                </p>

                                <div className="d-flex gap-2">
                                    <a
                                        href="#"
                                        aria-label="LinkedIn"
                                        className="d-flex align-items-center justify-content-center rounded-circle bg-brand-gradient text-white p-3"
                                    >
                                        <FaLinkedinIn />
                                    </a>

                                    <a
                                        href="#"
                                        aria-label="Facebook"
                                        className="d-flex align-items-center justify-content-center rounded-circle bg-brand-gradient text-white p-3"
                                    >
                                        <FaFacebookF />
                                    </a>

                                    <a
                                        href="#"
                                        aria-label="Instagram"
                                        className="d-flex align-items-center justify-content-center rounded-circle bg-brand-gradient text-white p-3"
                                    >
                                        <FaInstagram />
                                    </a>

                                    <a
                                        href="#"
                                        aria-label="Twitter"
                                        className="d-flex align-items-center justify-content-center rounded-circle bg-brand-gradient text-white p-3"
                                    >
                                        <FaTwitter />
                                    </a>
                                </div>
                            </div>

                        </div>
                    </Col>

                    {/* Right Contact Form */}
                    <Col lg="7" className="bg-light p-4 p-lg-5">

                        <ContactForm
                            size="large"
                            showHeader={true}
                            showLabels={true}
                            buttonText="Get Started"
                            fields={[
                                "name",
                                "email",
                                "phone",
                                "company",
                                "service",
                                "budget",
                                "message",
                            ]}
                        />
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ContactSection;
