
"use client";

import React, { useState } from "react";

import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button,
    Alert,
    Spinner,
} from "react-bootstrap";

import {
    FiCheckCircle,
    FiClock,
    FiShield,
    FiSend,
} from "react-icons/fi";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import api from "@/utils/axios";
import toast from "react-hot-toast";

// =====================================
// ZOD VALIDATION SCHEMA
// =====================================

const quoteSchema = z.object({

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
        .regex(
            /^[+]?[0-9\s()-]{7,20}$/,
            "Please enter a valid phone number"
        ),

    company: z
        .string()
        .trim()
        .min(1, "Company is required")
        .max(150, "Company name cannot exceed 150 characters"),

    serviceInterested: z
        .string()
        .min(1, "Please select a service"),

    estimateBudget: z
        .string()
        .trim()
        .min(1, "Estimated budget is required")
        .max(100, "Budget cannot exceed 100 characters"),

    projectDetails: z
        .string()
        .trim()
        .min(10, "Project details must be at least 10 characters")
        .max(5000, "Project details cannot exceed 5000 characters"),

});

// =====================================
// INITIAL FORM DATA
// =====================================

const initialFormData = {
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceInterested: "",
    estimateBudget: "",
    projectDetails: "",
};

// =====================================
// QUOTE PROCESS COMPONENT
// =====================================

const QuoteProcess = () => {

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
        resolver: zodResolver(quoteSchema),
        defaultValues: initialFormData,
        mode: "onBlur",
    });

    // =====================================
    // SUBMIT QUOTE FORM
    // =====================================

    const onSubmit = async (data) => {

        setLoading(true);

        setAlert({
            type: "",
            message: "",
        });

        try {

            const response = await api.post("/website/enquiries", data);

            if (!response.data.success) {
                throw new Error(
                    response.data.message || "Failed to submit quote request"
                );
            }

            toast.success(
                "Your enquiry request has been submitted successfully!"
            );

            setAlert({
                type: "success",
                message:
                    response.data.message ||
                    "Your enquiry request has been submitted successfully!",
            });

            // Reset form after successful submission
            reset(initialFormData);

        } catch (error) {

            console.error("Enquiry form error:", error);

            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "Something went wrong. Please try again.";

            setAlert({
                type: "danger",
                message: errorMessage,
            });

            toast.error(errorMessage);

        } finally {

            setLoading(false);

        }
    };

    return (
        <section className="bg-white py-4">
            <Container>
                <Row className="align-items-stretch g-4">

                    {/* LEFT CONTENT */}
                    <Col xs={12} lg={5}>
                        <div className="h-100 d-flex flex-column justify-content-center pe-lg-4">

                            <div className="d-inline-flex align-items-center gap-2 text-primary fw-semibold small mb-3">
                                <span>HOW IT WORKS</span>
                            </div>

                            <h2 className="fw-bold text-dark mb-3">
                                Get your quote in
                                <span className="text-st"> three simple steps.</span>
                            </h2>

                            <p className="mb-4">
                                A quick, no-pressure way to find out exactly what
                                your project or support plan will cost.
                            </p>

                            <div className="d-flex flex-column gap-4">

                                {/* STEP 1 */}
                                <div className="d-flex gap-3">
                                    <div className="flex-shrink-0">
                                        <div
                                            className="st-bg text-white rounded-circle d-flex align-items-center justify-content-center p-2"
                                            style={{
                                                width: "40px",
                                                height: "40px"
                                            }}
                                        >
                                            <span className="fw-bold small">
                                                01
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold text-dark mb-1">
                                            Tell us about your project
                                        </h5>

                                        <p className="mb-0">
                                            Share a few details about what you need
                                            and where you're stuck.
                                        </p>
                                    </div>
                                </div>

                                {/* STEP 2 */}
                                <div className="d-flex gap-3">
                                    <div className="flex-shrink-0">
                                        <div
                                            className="st-bg text-white rounded-circle d-flex align-items-center justify-content-center p-2"
                                            style={{
                                                width: "40px",
                                                height: "40px"
                                            }}
                                        >
                                            <span className="fw-bold small">
                                                02
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold text-dark mb-1">
                                            We review your requirements
                                        </h5>

                                        <p className="mb-0">
                                            Our team assesses your setup and puts
                                            together a tailored quote.
                                        </p>
                                    </div>
                                </div>

                                {/* STEP 3 */}
                                <div className="d-flex gap-3">
                                    <div className="flex-shrink-0">
                                        <div
                                            className="st-bg text-white rounded-circle d-flex align-items-center justify-content-center p-2"
                                            style={{
                                                width: "40px",
                                                height: "40px"
                                            }}
                                        >
                                            <span className="fw-bold small">
                                                03
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold text-dark mb-1">
                                            Get your free quote
                                        </h5>

                                        <p className="mb-0">
                                            We'll get back to you within one
                                            business day with pricing and next
                                            steps.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* TRUST BOX */}
                            <Card className="border-0 bg-light rounded-4 mt-4">
                                <Card.Body className="d-flex align-items-center gap-2 py-3">
                                    <FiCheckCircle
                                        className="text-primary flex-shrink-0"
                                        size={17}
                                    />

                                    <span className="small text-dark">
                                        No obligation, no pressure — just a
                                        clear, honest quote.
                                    </span>
                                </Card.Body>
                            </Card>

                        </div>
                    </Col>

                    {/* RIGHT SIDE */}
                    <Col xs={12} lg={7}>

                        <Card className="border-0 shadow-sm bg-light rounded-4 h-100">
                            <Card.Body className="py-4 px-4 px-lg-5">

                                {/* FORM HEADER */}
                                <div className="mb-4">
                                    <div className="d-flex align-items-center gap-2 text-primary small fw-semibold mb-2">
                                        <span>REQUEST A QUOTE</span>
                                    </div>
                                </div>

                                <Form
                                    noValidate
                                    onSubmit={handleSubmit(onSubmit)}
                                >

                                    {/* SUCCESS / ERROR ALERT */}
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

                                        {/* FULL NAME */}
                                        <Col xs={12} md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-semibold text-dark">
                                                    Full Name *
                                                </Form.Label>

                                                <Form.Control
                                                    type="text"
                                                    placeholder="Jane Doe"
                                                    maxLength={100}
                                                    className="rounded-3 py-2"
                                                    isInvalid={!!errors.name}
                                                    {...register("name")}
                                                />

                                                <Form.Control.Feedback type="invalid">
                                                    {errors.name?.message}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>

                                        {/* EMAIL */}
                                        <Col xs={12} md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-semibold text-dark">
                                                    Email *
                                                </Form.Label>

                                                <Form.Control
                                                    type="email"
                                                    placeholder="jane@company.com"
                                                    maxLength={254}
                                                    className="rounded-3 py-2"
                                                    isInvalid={!!errors.email}
                                                    {...register("email")}
                                                />

                                                <Form.Control.Feedback type="invalid">
                                                    {errors.email?.message}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>

                                        {/* PHONE */}
                                        <Col xs={12} md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-semibold text-dark">
                                                    Phone *
                                                </Form.Label>

                                                <Form.Control
                                                    type="tel"
                                                    placeholder="+44 1234 567890"
                                                    maxLength={30}
                                                    className="rounded-3 py-2"
                                                    isInvalid={!!errors.phone}
                                                    {...register("phone")}
                                                />

                                                <Form.Control.Feedback type="invalid">
                                                    {errors.phone?.message}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>

                                        {/* COMPANY */}
                                        <Col xs={12} md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-semibold text-dark">
                                                    Company *
                                                </Form.Label>

                                                <Form.Control
                                                    type="text"
                                                    placeholder="Company Ltd"
                                                    maxLength={150}
                                                    className="rounded-3 py-2"
                                                    isInvalid={!!errors.company}
                                                    {...register("company")}
                                                />

                                                <Form.Control.Feedback type="invalid">
                                                    {errors.company?.message}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>

                                        {/* SERVICE */}
                                        <Col xs={12} md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-semibold text-dark">
                                                    Service Interested In *
                                                </Form.Label>

                                                <Form.Select
                                                    className="rounded-3 py-2"
                                                    isInvalid={!!errors.serviceInterested}
                                                    {...register("serviceInterested")}
                                                >
                                                    <option value="">
                                                        Select a service
                                                    </option>

                                                    <option value="Cloud Solutions">
                                                        Cloud Solutions
                                                    </option>

                                                    <option value="Cybersecurity">
                                                        Cybersecurity
                                                    </option>

                                                    <option value="Managed IT Support">
                                                        Managed IT Support
                                                    </option>

                                                    <option value="Networking & Infrastructure">
                                                        Networking &amp; Infrastructure
                                                    </option>

                                                    <option value="Software Development">
                                                        Software Development
                                                    </option>

                                                    <option value="Data & Analytics">
                                                        Data &amp; Analytics
                                                    </option>

                                                    <option value="Hardware / Product Supply">
                                                        Hardware / Product Supply
                                                    </option>

                                                    <option value="Other">
                                                        Other / Not sure
                                                    </option>
                                                </Form.Select>

                                                {errors.serviceInterested && (
                                                    <div className="invalid-feedback d-block">
                                                        {errors.serviceInterested.message}
                                                    </div>
                                                )}
                                            </Form.Group>
                                        </Col>

                                        {/* BUDGET */}
                                        <Col xs={12} md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-semibold text-dark">
                                                    Estimated Budget *
                                                </Form.Label>

                                                <Form.Control
                                                    type="text"
                                                    placeholder="Enter budget amount"
                                                    maxLength={100}
                                                    className="rounded-3 py-2"
                                                    isInvalid={!!errors.estimateBudget}
                                                    {...register("estimateBudget")}
                                                />

                                                <Form.Control.Feedback type="invalid">
                                                    {errors.estimateBudget?.message}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>

                                        {/* PROJECT DETAILS */}
                                        <Col xs={12}>
                                            <Form.Group>
                                                <Form.Label className="small fw-semibold text-dark">
                                                    Project Details *
                                                </Form.Label>

                                                <Form.Control
                                                    as="textarea"
                                                    rows={3}
                                                    placeholder="Tell us about your project, current setup, and timeline..."
                                                    maxLength={5000}
                                                    className="rounded-3"
                                                    isInvalid={!!errors.projectDetails}
                                                    {...register("projectDetails")}
                                                />

                                                <Form.Control.Feedback type="invalid">
                                                    {errors.projectDetails?.message}
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>

                                        {/* SUBMIT BUTTON */}
                                        <Col xs={12}>
                                            <Button
                                                type="submit"
                                                variant="dark"
                                                disabled={loading}
                                                className="w-100 rounded-3 d-flex align-items-center justify-content-center gap-2 py-3 fw-semibold"
                                            >
                                                {loading ? (
                                                    <>
                                                        <Spinner
                                                            size="sm"
                                                            animation="border"
                                                        />
                                                        Submitting...
                                                    </>
                                                ) : (
                                                    <>
                                                        Request My Quote
                                                        <FiSend />
                                                    </>
                                                )}
                                            </Button>
                                        </Col>

                                    </Row>

                                </Form>

                                {/* FOOTER TRUST */}
                                <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 mt-4 pt-3 border-top">

                                    <div className="d-flex align-items-center gap-2">
                                        <FiCheckCircle
                                            className="text-primary"
                                            size={15}
                                        />

                                        <span className="small text-secondary">
                                            No obligation
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center gap-2">
                                        <FiClock
                                            className="text-primary"
                                            size={15}
                                        />

                                        <span className="small text-secondary">
                                            1 business day response
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center gap-2">
                                        <FiShield
                                            className="text-primary"
                                            size={15}
                                        />

                                        <span className="small text-secondary">
                                            Your details are secure
                                        </span>
                                    </div>

                                </div>

                            </Card.Body>
                        </Card>

                    </Col>

                </Row>
            </Container>
        </section>
    );
};

export default QuoteProcess;
