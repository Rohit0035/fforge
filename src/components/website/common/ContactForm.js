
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

const defaultFields = [
    "name",
    "email",
    "phone",
    "company",
    "service",
    "budget",
    "message",
];

const ContactForm = ({
    fields = defaultFields,
    size = "large",
    showHeader = false,
    showLabels = true,
    buttonText = "Send Message",
}) => {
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
    };

    const handleReset = () => {
        setFormData(initialFormData);
        setSubmitted(false);
    };

    const fieldConfig = {
        name: {
            label: "Full Name",
            type: "text",
            placeholder: "Enter your full name",
            required: true,
        },
        email: {
            label: "Business Email",
            type: "email",
            placeholder: "you@company.com",
            required: true,
        },
        phone: {
            label: "Phone Number",
            type: "tel",
            placeholder: "+91 00000 00000",
        },
        company: {
            label: "Company Name",
            type: "text",
            placeholder: "Your company name",
        },
        service: {
            label: "What Do You Need?",
            type: "select",
            options: [
                "Digital Marketing",
                "Lead Generation",
                "SEO & AI Visibility",
                "Marketing Automation",
                "Business Transformation",
                "Website Growth",
                "Ecommerce Growth",
                "Other",
            ],
        },
        budget: {
            label: "Estimated Budget",
            type: "select",
            options: [
                "Below ₹50,000",
                "₹50,000 - ₹1 Lakh",
                "₹1 Lakh - ₹5 Lakhs",
                "₹5 Lakhs - ₹10 Lakhs",
                "₹10 Lakhs+",
                "Not Decided",
            ],
        },
        message: {
            label: "Tell Us About Your Project",
            type: "textarea",
            placeholder: "Share your goals, challenges, and what you want to achieve...",
            required: true,
        },
    };

    const sizeConfig = {
        small: {
            spacing: "g-2",
            input: "py-2",
            textareaRows: 2,
            heading: "h5",
        },
        medium: {
            spacing: "g-3",
            input: "py-2",
            textareaRows: 3,
            heading: "h4",
        },
        large: {
            spacing: "g-3",
            input: "py-3",
            textareaRows: 4,
            heading: "h3",
        },
    };

    const currentSize = sizeConfig[size] || sizeConfig.large;

    const getFieldWidth = (field) => {
        if (size === "small") {
            return field === "message" ? 12 : 12;
        }

        if (size === "medium") {
            return field === "message" ? 12 : 6;
        }

        return field === "message" ? 12 : 6;
    };

    const renderField = (fieldName) => {
        const field = fieldConfig[fieldName];

        if (!field) return null;

        const commonProps = {
            name: fieldName,
            value: formData[fieldName],
            onChange: handleChange,
            required: !!field.required,
            placeholder: field.placeholder || `Enter ${field.label}`,
            className: field.type === "textarea" ? "" : currentSize.input,
        };

        return (
            <Col
                key={fieldName}
                md={getFieldWidth(fieldName)}
            >
                <FormGroup className="mb-0">
                    {showLabels && (
                        <Label className="fw-semibold text-dark small">
                            {field.label}
                            {field.required && (
                                <span className="text-danger"> *</span>
                            )}
                        </Label>
                        // <Label for={fieldName}>{config.label}</Label>
                    )}


                    {field.type === "select" ? (
                        <Input type="select" {...commonProps}>
                            <option value="">
                                Select {field.label}
                            </option>

                            {field.options.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </Input>
                    ) : field.type === "textarea" ? (
                        <Input
                            type="textarea"
                            rows={currentSize.textareaRows}
                            {...commonProps}
                        />
                    ) : (
                        <Input type={field.type} {...commonProps} />
                    )}
                </FormGroup>
            </Col>
        );
    };

    return (
        <>
            {showHeader && (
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
            )}

            {submitted ? (
                <div className="bg-white rounded-4 border p-4 text-center">
                    <FaCheckCircle className="text-success display-3 mb-3" />

                    <h4 className="fw-bold text-dark">
                        Thank You for Reaching Out!
                    </h4>

                    <p className="text-secondary mb-4">
                        Your form has been submitted in this demo.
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
                    <Row className={currentSize.spacing}>
                        {fields.map((field) => renderField(field))}

                        <Col xs="12">
                            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mt-2">
                                {/* <div className="d-flex align-items-center gap-2 text-secondary small">
                                    <FaCheckCircle className="text-success" />
                                    Your information stays confidential.
                                </div> */}

                                <Button type="submit" color="primary">
                                    {buttonText}
                                    <FaArrowRight className="ms-2" />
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
