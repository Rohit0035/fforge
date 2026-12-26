
"use client";

import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Collapse,
} from "reactstrap";

import {
    FaQuestionCircle,
    FaPlus,
    FaMinus,
} from "react-icons/fa";

const ServiceFAQ = ({
    label = "FREQUENTLY ASKED QUESTIONS",
    title,
    description,
    faqs = [],
}) => {
    const [open, setOpen] = useState(null);

    const toggle = (index) => {
        setOpen((prev) => (prev === index ? null : index));
    };

    return (
        <section className="pt-5 pb-0">
            <Container>

                {/* Center Heading */}
                <Row className="justify-content-center text-center mb-4">
                    <Col lg="8" data-aos="zoom-in">

                        <span className="badge bg-brand-gradient text-white rounded-pill px-3 py-2 mb-2">
                            <FaQuestionCircle className="me-2" />
                            {label}
                        </span>

                        <h2 className=" fw-bold mb-2">
                            {title}
                        </h2>

                        {description && (
                            <p className="text-secondary fs-6 mb-0 mx-auto">
                                {description}
                            </p>
                        )}

                    </Col>
                </Row>

                {/* FAQ 2 Column Grid */}
                <Row className="g-4">

                    {faqs.map((faq, index) => {
                        const isOpen = open === index;

                        return (
                            <Col
                                xs="12"
                                md="6"
                                key={index}
                                data-aos="zoom-in"
                            >

                                <div
                                    className={`h-100 border rounded-4 overflow-hidden ${
                                        isOpen
                                            ? "border-primary shadow-sm"
                                            : "border-light shadow-sm"
                                    }`}
                                >

                                    {/* Question */}
                                    <button
                                        type="button"
                                        onClick={() => toggle(index)}
                                        aria-expanded={isOpen}
                                        className="btn w-100 text-start p-3 p-lg-4 d-flex align-items-center gap-2 border-0 shadow-none"
                                    >

                                        <span className={`fw-bold ${
                                            isOpen
                                                ? "text-primary"
                                                : "text-secondary"
                                        }`}>
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="fw-semibold flex-grow-1 text-dark">
                                            {faq.question}
                                        </span>

                                        <span className="text-primary flex-shrink-0">
                                            {isOpen
                                                ? <FaMinus size={14} />
                                                : <FaPlus size={14} />
                                            }
                                        </span>

                                    </button>

                                    {/* Answer */}
                                    <Collapse isOpen={isOpen}>
                                        <div className="px-4 pb-4">
                                            <div className="border-top pt-3">
                                                <p className="text-secondary lh-lg mb-0">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    </Collapse>

                                </div>

                            </Col>
                        );
                    })}

                </Row>

            </Container>
        </section>
    );
};

export default ServiceFAQ;