
"use client";

import React, { useState } from "react";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Badge,
    Form,
    FormGroup,
    Label,
    Input,
    Progress,
} from "reactstrap";

import {
    FaStar,
    FaUserCircle,
    FaRegCommentDots,
    FaPen,
    FaCheckCircle,
} from "react-icons/fa";

import {
    FiX,
    FiMessageSquare,
} from "react-icons/fi";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

const ProductReviews = () => {
    const [showForm, setShowForm] = useState(false);
    const [rating, setRating] = useState(0);

    const [reviews, setReviews] = useState([
        {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            rating: 5,
            comment:
                "Excellent product quality. The packaging was really good and delivery was also very fast. Highly recommended!",
            date: "15 Nov 2026",
        },
        {
            id: 2,
            name: "Priya Verma",
            email: "priya@gmail.com",
            rating: 4,
            comment:
                "Really good product. Quality is nice and exactly as shown in the images. Happy with the purchase.",
            date: "12 Nov 2026",
        },
        {
            id: 3,
            name: "Amit Patel",
            email: "amit@gmail.com",
            rating: 5,
            comment:
                "Amazing experience! Worth the price. I would definitely purchase again.",
            date: "10 Nov 2026",
        },
        {
            id: 4,
            name: "Sneha Gupta",
            email: "sneha@gmail.com",
            rating: 3,
            comment:
                "Product is good overall, but delivery took a little longer than expected.",
            date: "08 Nov 2026",
        },
        {
            id: 5,
            name: "Vikram Singh",
            email: "vikram@gmail.com",
            rating: 5,
            comment:
                "Very satisfied with this purchase. Great quality and value for money.",
            date: "05 Nov 2026",
        },
    ]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        comment: "",
    });

    const averageRating =
        reviews.length > 0
            ? (
                reviews.reduce(
                    (total, review) => total + review.rating,
                    0
                ) / reviews.length
            ).toFixed(1)
            : "0.0";

    const ratingCount = (value) =>
        reviews.filter((review) => review.rating === value).length;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (rating < 1 || rating > 5) {
            alert("Please select a star rating.");
            return;
        }

        const newReview = {
            id: Date.now(),
            name: formData.name.trim(),
            email: formData.email.trim(),
            rating,
            comment: formData.comment.trim(),
            date: new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }),
        };

        setReviews((prev) => [newReview, ...prev]);

        setFormData({
            name: "",
            email: "",
            comment: "",
        });

        setRating(0);
        setShowForm(false);
    };

    const renderStars = (value, size = 15) => (
        <div className="d-flex align-items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    size={size}
                    className={
                        star <= value ? "text-warning" : "text-secondary"
                    }
                />
            ))}
        </div>
    );

    return (
        <section className="py-4" id="reviews">
            <Container>
                <Card className="border-0 shadow-sm rounded-3">
                    <CardBody className="p-3 p-md-4">

                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                            <div>
                                <h4 className="fw-bold mb-1">
                                    Customer Reviews
                                </h4>

                                <p className="text-muted small mb-0">
                                    See what customers are saying about this product.
                                </p>
                            </div>

                            <Button
                                color="primary"
                                onClick={() => setShowForm(!showForm)}
                                className="d-flex align-items-center gap-2"
                            >
                                {showForm ? <FiX /> : <FaPen />}
                                {showForm ? "Close Form" : "Write a Review"}
                            </Button>

                        </div>

                        <Row className="g-3 align-items-stretch mb-4">

                            <Col xs="12" md="4">
                                <Card className="border rounded-3 h-100 shadow-none">
                                    <CardBody className="text-center d-flex flex-column justify-content-center">

                                        <h1 className="fw-bold display-5 mb-1">
                                            {averageRating}
                                        </h1>

                                        <div className="d-flex justify-content-center mb-2">
                                            {renderStars(
                                                Math.round(Number(averageRating)),
                                                20
                                            )}
                                        </div>

                                        <p className="text-muted small mb-0">
                                            Based on {reviews.length} reviews
                                        </p>

                                    </CardBody>
                                </Card>
                            </Col>

                            <Col xs="12" md="8">
                                <Card className="border rounded-3 h-100 shadow-none">
                                    <CardBody className="d-flex flex-column justify-content-center">

                                        <h6 className="fw-bold mb-3">
                                            Rating Breakdown
                                        </h6>

                                        {[5, 4, 3, 2, 1].map((star) => (
                                            <div
                                                key={star}
                                                className="d-flex align-items-center gap-2 mb-2"
                                            >
                                                <span
                                                    className="small fw-semibold"
                                                    style={{ width: "38px" }}
                                                >
                                                    {star} <FaStar className="text-warning" size={11} />
                                                </span>

                                                <Progress
                                                    value={
                                                        reviews.length
                                                            ? (ratingCount(star) / reviews.length) * 100
                                                            : 0
                                                    }
                                                    color="warning"
                                                    className="flex-grow-1"
                                                    style={{ height: "8px" }}
                                                />

                                                <span
                                                    className="text-muted small text-end"
                                                    style={{ width: "25px" }}
                                                >
                                                    {ratingCount(star)}
                                                </span>
                                            </div>
                                        ))}

                                    </CardBody>
                                </Card>
                            </Col>

                        </Row>

                        {showForm && (
                            <Card className="border rounded-3 mb-4 shadow-none">
                                <CardBody className="p-3 p-md-4">

                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <div>
                                            <h5 className="fw-bold mb-1">
                                                Write Your Review
                                            </h5>

                                            <p className="text-muted small mb-0">
                                                Share your experience with other customers.
                                            </p>
                                        </div>

                                        <Button
                                            color="light"
                                            size="sm"
                                            onClick={() => setShowForm(false)}
                                            aria-label="Close review form"
                                        >
                                            <FiX size={18} />
                                        </Button>
                                    </div>

                                    <Form onSubmit={handleSubmit}>

                                        <Row>
                                            <Col xs="12" md="6">
                                                <FormGroup>
                                                    <Label className="fw-semibold">
                                                        Full Name *
                                                    </Label>

                                                    <Input
                                                        type="text"
                                                        name="name"
                                                        placeholder="Enter your full name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </FormGroup>
                                            </Col>

                                            <Col xs="12" md="6">
                                                <FormGroup>
                                                    <Label className="fw-semibold">
                                                        Email Address *
                                                    </Label>

                                                    <Input
                                                        type="email"
                                                        name="email"
                                                        placeholder="Enter your email address"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </FormGroup>
                                            </Col>
                                        </Row>

                                        <FormGroup>
                                            <Label className="fw-semibold d-block">
                                                Your Rating *
                                            </Label>

                                            <div className="d-flex align-items-center gap-2 flex-wrap">

                                                <div className="d-flex align-items-center gap-2">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <button
                                                            key={star}
                                                            type="button"
                                                            className="border-0 bg-transparent p-0"
                                                            onClick={() => setRating(star)}
                                                            aria-label={`Rate ${star} out of 5`}
                                                            aria-pressed={rating === star}
                                                        >
                                                            <FaStar
                                                                size={25}
                                                                className={
                                                                    star <= rating
                                                                        ? "text-warning"
                                                                        : "text-secondary"
                                                                }
                                                            />
                                                        </button>
                                                    ))}
                                                </div>

                                                <span className="text-muted small">
                                                    {rating
                                                        ? `${rating} out of 5 stars`
                                                        : "Select your rating"}
                                                </span>

                                            </div>
                                        </FormGroup>

                                        <FormGroup>
                                            <Label className="fw-semibold">
                                                Your Comments *
                                            </Label>

                                            <Input
                                                type="textarea"
                                                name="comment"
                                                rows="4"
                                                placeholder="Write your product experience..."
                                                value={formData.comment}
                                                onChange={handleChange}
                                                required
                                            />
                                        </FormGroup>

                                        <div className="d-flex flex-wrap gap-2">

                                            <Button
                                                color="primary"
                                                type="submit"
                                                disabled={
                                                    !formData.name.trim() ||
                                                    !formData.email.trim() ||
                                                    !formData.comment.trim() ||
                                                    rating === 0
                                                }
                                            >
                                                <FaCheckCircle className="me-2" />
                                                Submit Review
                                            </Button>

                                            <Button
                                                color="light"
                                                type="button"
                                                onClick={() => setShowForm(false)}
                                            >
                                                Cancel
                                            </Button>

                                        </div>

                                    </Form>

                                </CardBody>
                            </Card>
                        )}

                        <div className="border-top pt-4">

                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">

                                <div className="d-flex align-items-center gap-2">

                                    <h5 className="fw-bold mb-0">
                                        All Customer Reviews
                                    </h5>

                                    <Badge color="primary" pill>
                                        {reviews.length}
                                    </Badge>
                                </div>

                            </div>

                            {reviews.length > 0 ? (

                                <PerfectScrollbar
                                    options={{
                                        suppressScrollX: true,
                                        wheelPropagation: false,
                                    }}
                                    style={{ maxHeight: "480px" }}
                                >
                                    <div className="pe-2">

                                        {reviews.map((review) => (
                                            <Card
                                                key={review.id}
                                                className="border-0 bg-light rounded-3 mb-3 shadow-none"
                                            >
                                                <CardBody className="p-3">
                                                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <FaUserCircle
                                                                size={40}
                                                                className="text-secondary"
                                                            />
                                                            <div>
                                                                <h6 className="fw-bold mb-1">
                                                                    {review.name}
                                                                    <span className="pill-rounded small ms-2"
                                                                        style={{
                                                                            color: 'green'
                                                                        }} >

                                                                        <FaCheckCircle className="me-1" />
                                                                        Verified

                                                                    </span>
                                                                </h6>
                                                                <small className="text-muted">
                                                                    {review.email}
                                                                </small>
                                                            </div>
                                                        </div>
                                                        <div className="text-md-end">
                                                            {renderStars(review.rating, 16)}
                                                            <small className="text-muted d-block mt-1">
                                                                {review.date}
                                                            </small>
                                                        </div>
                                                    </div>

                                                    <div className="mt-3">
                                                        <p className="text-small mb-2">
                                                            {review.comment}
                                                        </p>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        ))}

                                    </div>
                                </PerfectScrollbar>

                            ) : (

                                <div className="text-center border rounded-3 py-5">

                                    <FaRegCommentDots
                                        size={40}
                                        className="text-muted mb-3"
                                    />

                                    <h6 className="fw-bold">
                                        No Reviews Yet
                                    </h6>

                                    <p className="text-muted small mb-0">
                                        Be the first to share your experience!
                                    </p>

                                </div>

                            )}

                        </div>

                    </CardBody>
                </Card>
            </Container>
        </section>
    );
};

export default ProductReviews;
