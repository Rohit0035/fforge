
"use client";

import React, { useState } from "react";
import {
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Row,
    Col,
} from "reactstrap";

import {
    FaArrowRight,
    FaCheckCircle,
    FaPaperPlane,
} from "react-icons/fa";

const ContactForm = () => {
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
        <>
            <div className="mb-4">
                <span className="text-brand-gradient fw-bold small">
                    YOUR NEXT CHAPTER STARTS HERE
                </span>

                <h3 className="fw-bold text-dark mt-2 mb-2">
                    Tell Us About Your Project
                </h3>

                <p className="text-secondary mb-0 small">
                    Share a few details with us. Our team will
                    connect with you to discuss the next steps.
                </p>
            </div>

            {submitted ? (
                <div className="bg-white rounded-4 border p-4 p-lg-5 text-center">
                    <FaCheckCircle className="text-success display-3 mb-3" />

                    <h4 className="fw-bold text-dark">
                        Thank You for Reaching Out!
                    </h4>

                    <p className="text-secondary mb-4">
                        Your form has been submitted in this demo.
                        Connect your API to receive actual inquiries.
                    </p>

                    <Button
                        color="primary"
                        className="rounded-pill px-4"
                        onClick={handleReset}
                    >
                        Send Another Inquiry
                        <FaArrowRight className="ms-2" />
                    </Button>
                </div>
            ) : (
                <Form onSubmit={handleSubmit}>
                    <Row className="g-3">
                        <Col md="6">
                            <FormGroup>
                                <Label className="fw-semibold text-dark small">
                                    Full Name <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="py-3 border-0 shadow-sm"
                                />
                            </FormGroup>
                        </Col>

                        <Col md="6">
                            <FormGroup>
                                <Label className="fw-semibold text-dark small">
                                    Business Email <span className="text-danger">*</span>
                                </Label>
                                <Input
                                    type="email"
                                    name="email"
                                    placeholder="you@company.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="py-3 border-0 shadow-sm"
                                />
                            </FormGroup>
                        </Col>

                        <Col md="6">
                            <FormGroup>
                                <Label className="fw-semibold text-dark small">
                                    Phone Number
                                </Label>
                                <Input
                                    type="tel"
                                    name="phone"
                                    placeholder="+91 00000 00000"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="py-3 border-0 shadow-sm"
                                />
                            </FormGroup>
                        </Col>

                        <Col md="6">
                            <FormGroup>
                                <Label className="fw-semibold text-dark small">
                                    Company Name
                                </Label>
                                <Input
                                    type="text"
                                    name="company"
                                    placeholder="Your company name"
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="py-3 border-0 shadow-sm"
                                />
                            </FormGroup>
                        </Col>

                        <Col md="6">
                            <FormGroup>
                                <Label className="fw-semibold text-dark small">
                                    What Do You Need?
                                </Label>
                                <Input
                                    type="select"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="py-3 border-0 shadow-sm"
                                >
                                    <option value="">Select a service</option>
                                    <option value="Digital Marketing">Digital Marketing</option>
                                    <option value="Lead Generation">Lead Generation</option>
                                    <option value="SEO & AI Visibility">SEO & AI Visibility</option>
                                    <option value="Marketing Automation">Marketing Automation</option>
                                    <option value="Business Transformation">Business Transformation</option>
                                    <option value="Website Growth">Website Growth</option>
                                    <option value="Ecommerce Growth">Ecommerce Growth</option>
                                    <option value="Other">Other</option>
                                </Input>
                            </FormGroup>
                        </Col>

                        <Col md="6">
                            <FormGroup>
                                <Label className="fw-semibold text-dark small">
                                    Estimated Budget
                                </Label>
                                <Input
                                    type="select"
                                    name="budget"
                                    value={formData.budget}
                                    onChange={handleChange}
                                    className="py-3 border-0 shadow-sm"
                                >
                                    <option value="">Select your budget</option>
                                    <option value="Below ₹50,000">Below ₹50,000</option>
                                    <option value="₹50,000 - ₹1 Lakh">₹50,000 - ₹1 Lakh</option>
                                    <option value="₹1 Lakh - ₹5 Lakhs">₹1 Lakh - ₹5 Lakhs</option>
                                    <option value="₹5 Lakhs - ₹10 Lakhs">₹5 Lakhs - ₹10 Lakhs</option>
                                    <option value="₹10 Lakhs+">₹10 Lakhs+</option>
                                    <option value="Not Decided">Not Decided</option>
                                </Input>
                            </FormGroup>
                        </Col>

                        <Col md="12">
                            <FormGroup>
                                <Label className="fw-semibold text-dark small">
                                    Tell Us About Your Project
                                    <span className="text-danger"> *</span>
                                </Label>
                                <Input
                                    type="textarea"
                                    name="message"
                                    rows="4"
                                    placeholder="Share your goals, challenges, and what you want to achieve..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="border-0 shadow-sm"
                                />
                            </FormGroup>
                        </Col>

                        <Col md="12">
                            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mt-2">
                                <div className="d-flex align-items-center gap-2 text-secondary small">
                                    <FaCheckCircle className="text-success" />
                                    Your information stays confidential.
                                </div>

                                <Button type="submit" className="btn-primary">
                                    Send Your Inquiry
                                    <FaPaperPlane className="ms-2" />
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Form>
            )}
        </>
    );
};

export default ContactForm;
