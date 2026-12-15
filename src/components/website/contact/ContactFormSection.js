
"use client";

import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Form,
    Button,
    Alert,
    Spinner,
} from "react-bootstrap";

import {
    FiSend,
    FiCheckCircle,
} from "react-icons/fi";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import api from "@/utils/axios";
import toast from "react-hot-toast";

// Zod validation schema
const contactSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name cannot exceed 100 characters"),

    email: z
        .string()
        .trim()
        .min(1, "Email is required")
        .email("Please enter a valid email address")
        .max(254, "Email cannot exceed 254 characters"),

    phone: z
        .string()
        .trim()
        .min(1, "Phone is required")
        .max(30, "Phone cannot exceed 30 characters")
        .refine(
            (value) =>
                value === "" ||
                /^[+]?[\d\s()-]{7,20}$/.test(value),
            "Please enter a valid phone number"
        ),

    company: z
        .string()
        .min(1, "Company is required")
        .trim()
        .max(150, "Company name cannot exceed 150 characters"),

    subject: z
        .string()
        .trim()
        .min(3, "Subject must be at least 3 characters")
        .max(200, "Subject cannot exceed 200 characters"),

    message: z
        .string()
        .trim()
        .min(10, "Message must be at least 10 characters")
        .max(5000, "Message cannot exceed 5000 characters"),
});

const initialFormData = {
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
};

const ContactFormSection = () => {
    const [loading, setLoading] = useState(false);

    const [alert, setAlert] = useState({
        type: "",
        message: "",
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(contactSchema),
        defaultValues: initialFormData,
        mode: "onBlur",
    });

    // Submit contact form
    const onSubmit = async (data) => {
        setLoading(true);

        setAlert({
            type: "",
            message: "",
        });

        try {
            const response = await api.post("/website/contact",data);

            if (!response.data.success) {
                throw new Error(
                    response.data.message || "Failed to submit form"
                );
            }
            toast.success("Your message has been submitted successfully!")
            setAlert({
                type: "success",
                message:
                    response.data.message ||
                    "Your message has been submitted successfully!",
            });

            // Reset form after successful submission
            reset(initialFormData);

        } catch (error) {
            console.error("Contact form error:", error);

            setAlert({
                type: "danger",
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Something went wrong. Please try again.",
            });

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="bg-light pt-0 pb-4">
            <Container>
                <Row className="justify-content-center">
                    <Col lg={12}>
                        <div className="bg-dark text-white rounded-4 p-4 p-lg-5 shadow">
                            <Row className="align-items-center">

                                {/* Left Content */}
                                <Col lg={5} className="mb-3" data-aos="zoom-in">

                                    <span className="text-st fw-semibold">
                                        GET IN TOUCH
                                    </span>

                                    <h2 className="fw-bold mt-3 mb-3 text-white">
                                        Tell us about
                                        <br />
                                        your project.
                                    </h2>

                                    <p className="text-white">
                                        Whether you have a question, need a quote,
                                        or want to discuss a new project, we'd love
                                        to hear from you.
                                    </p>

                                    <div className="mt-4 mb-3">
                                        {[
                                            "Quick response from our team",
                                            "Professional consultation",
                                            "No-obligation project discussion",
                                            "Expert IT hardware recommendations",
                                            "Tailored solutions for your business needs",
                                            "Competitive pricing and budget-friendly options",
                                            "New and professionally refurbished IT equipment",
                                            "Networking, servers, and infrastructure solutions",
                                            "Ongoing technical support and after-sales assistance",
                                        ].map((item, index) => (
                                            <div
                                                key={index}
                                                className="d-flex gap-3 mb-3"
                                            >
                                                <FiCheckCircle className="text-st mt-1 flex-shrink-0" />
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </Col>

                                {/* Contact Form */}
                                <Col lg={7} id="contactus" data-aos="zoom-in">
                                    <div className="mb-3 shadow p-4 gradient-bg-dark rounded-4">

                                        <Form
                                            noValidate
                                            onSubmit={handleSubmit(onSubmit)}
                                        >

                                            {/* Success / Error Alert */}
                                            {alert.message && (
                                                <Alert
                                                    variant={alert.type}
                                                    dismissible
                                                    onClose={() =>
                                                        setAlert({
                                                            type: "",
                                                            message: "",
                                                        })
                                                    }
                                                >
                                                    {alert.message}
                                                </Alert>
                                            )}

                                            <Row className="g-3">

                                                {/* Name */}
                                                <Col md={6}>
                                                    <Form.Group>
                                                        <Form.Label>Name *</Form.Label>

                                                        <Form.Control
                                                            type="text"
                                                            placeholder="Your name"
                                                            className="py-3"
                                                            maxLength={100}
                                                            isInvalid={!!errors.name}
                                                            {...register("name")}
                                                        />

                                                        <Form.Control.Feedback type="invalid">
                                                            {errors.name?.message}
                                                        </Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>

                                                {/* Email */}
                                                <Col md={6}>
                                                    <Form.Group>
                                                        <Form.Label>Email *</Form.Label>

                                                        <Form.Control
                                                            type="email"
                                                            placeholder="you@example.com"
                                                            className="py-3"
                                                            maxLength={254}
                                                            isInvalid={!!errors.email}
                                                            {...register("email")}
                                                        />

                                                        <Form.Control.Feedback type="invalid">
                                                            {errors.email?.message}
                                                        </Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>

                                                {/* Phone */}
                                                <Col md={6}>
                                                    <Form.Group>
                                                        <Form.Label>Phone</Form.Label>

                                                        <Form.Control
                                                            type="tel"
                                                            placeholder="+44"
                                                            className="py-3"
                                                            maxLength={30}
                                                            isInvalid={!!errors.phone}
                                                            {...register("phone")}
                                                        />

                                                        <Form.Control.Feedback type="invalid">
                                                            {errors.phone?.message}
                                                        </Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>

                                                {/* Company */}
                                                <Col md={6}>
                                                    <Form.Group>
                                                        <Form.Label>Company</Form.Label>

                                                        <Form.Control
                                                            type="text"
                                                            placeholder="Company name"
                                                            className="py-3"
                                                            maxLength={150}
                                                            isInvalid={!!errors.company}
                                                            {...register("company")}
                                                        />

                                                        <Form.Control.Feedback type="invalid">
                                                            {errors.company?.message}
                                                        </Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>

                                                {/* Subject */}
                                                <Col xs={12}>
                                                    <Form.Group>
                                                        <Form.Label>Subject *</Form.Label>

                                                        <Form.Control
                                                            type="text"
                                                            placeholder="How can we help?"
                                                            className="py-3"
                                                            maxLength={200}
                                                            isInvalid={!!errors.subject}
                                                            {...register("subject")}
                                                        />

                                                        <Form.Control.Feedback type="invalid">
                                                            {errors.subject?.message}
                                                        </Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>

                                                {/* Message */}
                                                <Col xs={12}>
                                                    <Form.Group>
                                                        <Form.Label>Message *</Form.Label>

                                                        <Form.Control
                                                            as="textarea"
                                                            rows={3}
                                                            placeholder="Tell us about your project..."
                                                            maxLength={5000}
                                                            isInvalid={!!errors.message}
                                                            {...register("message")}
                                                        />

                                                        <Form.Control.Feedback type="invalid">
                                                            {errors.message?.message}
                                                        </Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>

                                                {/* Submit Button */}
                                                <Col xs={12}>
                                                    <Button
                                                        type="submit"
                                                        variant="warning"
                                                        size="lg"
                                                        className="w-100 py-3 fw-bold"
                                                        disabled={loading}
                                                    >
                                                        {loading ? (
                                                            <>
                                                                <Spinner
                                                                    size="sm"
                                                                    animation="border"
                                                                    className="me-2"
                                                                />
                                                                Submitting...
                                                            </>
                                                        ) : (
                                                            <>
                                                                Send Message
                                                                <FiSend className="ms-2" />
                                                            </>
                                                        )}
                                                    </Button>
                                                </Col>

                                            </Row>
                                        </Form>
                                    </div>
                                </Col>

                            </Row>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ContactFormSection;
