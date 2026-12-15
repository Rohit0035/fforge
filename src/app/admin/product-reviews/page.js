
"use client";

import { useMemo, useState } from "react";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Input,
    Badge,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Alert,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
    FiPlus,
    FiEdit,
    FiTrash2,
    FiStar,
    FiMessageSquare,
    FiUsers,
    FiCheckCircle,
    FiXCircle,
    FiSearch,
    FiCalendar,
    FiMail,
    FiUser,
    FiShield,
} from "react-icons/fi";

import { FaStar } from "react-icons/fa";

import { z } from "zod";
import toast from "react-hot-toast";

import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

const reviewSchema = z.object({
    name: z.string().trim().min(2, "Customer name is required"),
    email: z.string().trim().email("Enter a valid email address"),
    rating: z.number().min(1, "Please select a rating").max(5),
    comment: z.string().trim().min(5, "Comment must contain at least 5 characters"),
    verified: z.boolean(),
    status: z.enum(["Active", "Inactive"]),
});


const initialReviews = [
    {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        rating: 5,
        comment:
            "Excellent product quality. The packaging was really good and delivery was also very fast. Highly recommended!",
        verified: true,
        status: "Active",
        date: "2026-11-15",
    },
    {
        id: 2,
        name: "Priya Verma",
        email: "priya@gmail.com",
        rating: 4,
        comment:
            "Really good product. Quality is nice and exactly as shown in the images. Happy with the purchase.",
        verified: true,
        status: "Active",
        date: "2026-11-12",
    },
    {
        id: 3,
        name: "Amit Patel",
        email: "amit@gmail.com",
        rating: 5,
        comment:
            "Amazing experience! Worth the price. I would definitely purchase again.",
        verified: false,
        status: "Active",
        date: "2026-11-10",
    },
    {
        id: 4,
        name: "Sneha Gupta",
        email: "sneha@gmail.com",
        rating: 3,
        comment:
            "Product is good overall, but delivery took a little longer than expected.",
        verified: true,
        status: "Inactive",
        date: "2026-11-08",
    },
    {
        id: 5,
        name: "Vikram Singh",
        email: "vikram@gmail.com",
        rating: 5,
        comment:
            "Very satisfied with this purchase. Great quality and value for money.",
        verified: true,
        status: "Active",
        date: "2026-11-05",
    },
    {
        id: 6,
        name: "Neha Joshi",
        email: "neha@gmail.com",
        rating: 2,
        comment:
            "The product is okay, but I expected better quality for this price.",
        verified: false,
        status: "Active",
        date: "2026-11-03",
    },
    {
        id: 7,
        name: "Karan Mehta",
        email: "karan@gmail.com",
        rating: 4,
        comment:
            "Good product and nice packaging. Overall a positive shopping experience.",
        verified: true,
        status: "Active",
        date: "2026-11-01",
    },
];


const getReviewId = (review) => review._id || review.id;

const getInitials = (name = "") =>
    name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};


const StarRating = ({ rating = 0, size = 16 }) => {
    return (
        <div className="d-flex align-items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    size={size}
                    className={
                        star <= rating
                            ? "text-warning"
                            : "text-secondary"
                    }
                />
            ))}
        </div>
    );
};


const ReviewFormModal = ({
    isOpen,
    toggle,
    review,
    onSave,
}) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        rating: 0,
        comment: "",
        verified: false,
        status: "Active",
    });

    const [errors, setErrors] = useState({});

    const [previousReviewId, setPreviousReviewId] = useState(null);

    if (isOpen && getReviewId(review || {}) !== previousReviewId) {
        setPreviousReviewId(getReviewId(review || {}));

        setFormData({
            name: review?.name || "",
            email: review?.email || "",
            rating: review?.rating || 0,
            comment: review?.comment || "",
            verified: review?.verified ?? false,
            status: review?.status || "Active",
        });

        setErrors({});
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleRating = (value) => {
        setFormData((prev) => ({
            ...prev,
            rating: value,
        }));

        setErrors((prev) => ({
            ...prev,
            rating: "",
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validation = reviewSchema.safeParse({
            ...formData,
            rating: Number(formData.rating),
        });

        if (!validation.success) {
            const fieldErrors = {};

            validation.error.issues.forEach((issue) => {
                fieldErrors[issue.path[0]] = issue.message;
            });

            setErrors(fieldErrors);
            return;
        }

        onSave({
            ...validation.data,
            ...(review ? { id: getReviewId(review) } : {}),
        });
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            size="lg"
            backdrop="static" 
             className="small"
        >
            <ModalHeader toggle={toggle}>
                <div>
                    <h5 className="fw-bold mb-1">
                        {review ? "Edit Customer Review" : "Add Customer Review"}
                    </h5>

                    <small className="text-muted">
                        Manage customer feedback and ratings.
                    </small>
                </div>
            </ModalHeader>

            <Form onSubmit={handleSubmit}>
                <ModalBody>
                    <h6 className="fw-bold mb-3">
                        Customer Information
                    </h6>

                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Customer Name *
                                </Label>

                                <Input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter customer name"
                                    invalid={!!errors.name}
                                />

                                {errors.name && (
                                    <small className="text-danger">
                                        {errors.name}
                                    </small>
                                )}
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label className="fw-semibold">
                                    Email Address *
                                </Label>

                                <Input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    invalid={!!errors.email}
                                />

                                {errors.email && (
                                    <small className="text-danger">
                                        {errors.email}
                                    </small>
                                )}
                            </FormGroup>
                        </Col>
                    </Row>

                    <hr />

                    <h6 className="fw-bold mb-3">
                        Product Rating
                    </h6>

                    <FormGroup>
                        <Label className="fw-semibold d-block">
                            Select Rating *
                        </Label>

                        <div className="d-flex align-items-center flex-wrap gap-3">

                            <div className="d-flex align-items-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        className="border-0 bg-transparent p-0"
                                        onClick={() => handleRating(star)}
                                        aria-label={`Set ${star} star rating`}
                                    >
                                        <FaStar
                                            size={28}
                                            className={
                                                star <= formData.rating
                                                    ? "text-warning"
                                                    : "text-secondary"
                                            }
                                        />
                                    </button>
                                ))}
                            </div>

                            <Badge color="warning" pill>
                                {formData.rating
                                    ? `${formData.rating} / 5 Stars`
                                    : "Not Rated"}
                            </Badge>

                        </div>

                        {errors.rating && (
                            <small className="text-danger d-block mt-2">
                                {errors.rating}
                            </small>
                        )}
                    </FormGroup>

                    <FormGroup>
                        <Label className="fw-semibold">
                            Customer Comments *
                        </Label>

                        <Input
                            type="textarea"
                            name="comment"
                            rows="4"
                            value={formData.comment}
                            onChange={handleChange}
                            placeholder="Enter customer review comments..."
                            invalid={!!errors.comment}
                        />

                        {errors.comment && (
                            <small className="text-danger">
                                {errors.comment}
                            </small>
                        )}
                    </FormGroup>

                    <hr />

                    <h6 className="fw-bold mb-3">
                        Review Settings
                    </h6>

                    <Row>
                        <Col md={6}>
                            <div className="border rounded-3 p-3 h-100">
                                <FormGroup check className="mb-0">
                                    <Input
                                        type="checkbox"
                                        name="verified"
                                        id="verified"
                                        checked={formData.verified}
                                        onChange={handleChange}
                                    />

                                    <Label
                                        check
                                        for="verified"
                                        className="fw-semibold"
                                    >
                                        Verified Purchase
                                    </Label>
                                </FormGroup>

                                <small className="text-muted d-block mt-2">
                                    Mark this review as a verified customer purchase.
                                </small>
                            </div>
                        </Col>

                        <Col md={6}>
                            <div className="border rounded-3 p-3 h-100">
                                <FormGroup className="mb-0">
                                    <Label className="fw-semibold">
                                        Review Status
                                    </Label>

                                    <Input
                                        type="select"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option value="Active">
                                            Active
                                        </option>

                                        <option value="Inactive">
                                            Inactive
                                        </option>
                                    </Input>
                                </FormGroup>
                            </div>
                        </Col>
                    </Row>

                </ModalBody>

                <ModalFooter>
                    <Button
                        color="light"
                        type="button"
                        onClick={toggle}
                    >
                        Cancel
                    </Button>

                    <Button color="primary" type="submit">
                        {review ? (
                            <>
                                <FiEdit className="me-2" />
                                Update Review
                            </>
                        ) : (
                            <>
                                <FiPlus className="me-2" />
                                Add Review
                            </>
                        )}
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};


const ExpandedReview = ({ review }) => {
    return (
        <div className="bg-light p-3 p-md-4">

            <Row className="g-3">

                <Col lg={4}>
                    <h6 className="fw-bold mb-3">
                        Customer Information
                    </h6>

                    <p className="mb-2">
                        <strong>Name:</strong> {review.name}
                    </p>

                    <p className="mb-2">
                        <strong>Email:</strong> {review.email}
                    </p>

                    <p className="mb-2">
                        <strong>Date:</strong> {formatDate(review.date)}
                    </p>
                </Col>

                <Col lg={4}>
                    <h6 className="fw-bold mb-3">
                        Rating Information
                    </h6>

                    <div className="d-flex align-items-center gap-2 mb-3">
                        <StarRating rating={review.rating} size={18} />

                        <strong>{review.rating}/5</strong>
                    </div>

                    <p className="mb-2">
                        <strong>Purchase:</strong>{" "}
                        <Badge color={review.verified ? "success" : "secondary"}>
                            {review.verified ? "Verified" : "Unverified"}
                        </Badge>
                    </p>

                    <p className="mb-2">
                        <strong>Status:</strong>{" "}
                        <Badge color={review.status === "Active" ? "success" : "secondary"}>
                            {review.status}
                        </Badge>
                    </p>
                </Col>

                <Col lg={4}>
                    <h6 className="fw-bold mb-3">
                        Review Comment
                    </h6>

                    <p className="text-muted mb-0">
                        {review.comment}
                    </p>
                </Col>

            </Row>

        </div>
    );
};

const ProductReviewList = () => {

    const [reviews, setReviews] = useState(initialReviews);

    const [search, setSearch] = useState("");
    const [filterRating, setFilterRating] = useState("All");
    const [filterVerified, setFilterVerified] = useState("All");
    const [filterStatus, setFilterStatus] = useState("All");

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedReview, setSelectedReview] = useState(null);

    const [expandedId, setExpandedId] = useState(null);


    const totalReviews = reviews.length;

    const averageRating = totalReviews
        ? (
            reviews.reduce((total, item) => total + item.rating, 0) /
            totalReviews
        ).toFixed(1)
        : "0.0";

    const verifiedCount = reviews.filter(
        (item) => item.verified
    ).length;

    const activeCount = reviews.filter(
        (item) => item.status === "Active"
    ).length;



    const toggleModal = () => {
        setModalOpen((prev) => !prev);
    };

    const handleAdd = () => {
        setSelectedReview(null);
        setModalOpen(true);
    };

    const handleEdit = (review) => {
        setSelectedReview(review);
        setModalOpen(true);
    };



    const handleSave = (data) => {

        if (selectedReview) {

            setReviews((prev) =>
                prev.map((item) =>
                    getReviewId(item) === getReviewId(selectedReview)
                        ? {
                            ...item,
                            ...data,
                            id: getReviewId(selectedReview),
                        }
                        : item
                )
            );

            toast.success("Review updated successfully.");

        } else {

            const newReview = {
                ...data,
                id: Date.now(),
                date: new Date().toISOString().split("T")[0],
            };

            setReviews((prev) => [
                newReview,
                ...prev,
            ]);

            toast.success("Review added successfully.");
        }

        setModalOpen(false);
        setSelectedReview(null);
    };



    const handleDelete = (id) => {

        if (!window.confirm("Are you sure you want to delete this review?")) {
            return;
        }

        setReviews((prev) =>
            prev.filter((item) => getReviewId(item) !== id)
        );

        if (expandedId === id) {
            setExpandedId(null);
        }

        toast.success("Review deleted successfully.");
    };


    const toggleVerified = (row) => {

        const id = getReviewId(row);

        setReviews((prev) =>
            prev.map((item) =>
                getReviewId(item) === id
                    ? {
                        ...item,
                        verified: !item.verified,
                    }
                    : item
            )
        );

        toast.success(
            row.verified
                ? "Purchase verification removed."
                : "Purchase verified successfully."
        );
    };


    const toggleStatus = (row) => {

        const id = getReviewId(row);

        const newStatus =
            row.status === "Active" ? "Inactive" : "Active";

        setReviews((prev) =>
            prev.map((item) =>
                getReviewId(item) === id
                    ? {
                        ...item,
                        status: newStatus,
                    }
                    : item
            )
        );

        toast.success(`Review ${newStatus.toLowerCase()} successfully.`);
    };



    const filteredReviews = useMemo(() => {

        return reviews.filter((review) => {

            const searchText = search.toLowerCase().trim();

            const matchesSearch =
                review.name.toLowerCase().includes(searchText) ||
                review.email.toLowerCase().includes(searchText) ||
                review.comment.toLowerCase().includes(searchText);

            const matchesRating =
                filterRating === "All" ||
                review.rating === Number(filterRating);

            const matchesVerified =
                filterVerified === "All" ||
                (filterVerified === "Verified" && review.verified) ||
                (filterVerified === "Unverified" && !review.verified);

            const matchesStatus =
                filterStatus === "All" ||
                review.status === filterStatus;

            return (
                matchesSearch &&
                matchesRating &&
                matchesVerified &&
                matchesStatus
            );
        });

    }, [
        reviews,
        search,
        filterRating,
        filterVerified,
        filterStatus,
    ]);



    const columns = [

        {
            name: "Customer",
            selector: (row) => row.name,
            sortable: true,
            grow: 2,

            cell: (row) => (
                <div className="d-flex align-items-center gap-2 py-2">

                    <div
                        className="bg-light text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                        style={{
                            width: "40px",
                            height: "40px",
                        }}
                    >
                        {getInitials(row.name)}
                    </div>

                    <div>
                        <div className="fw-semibold">
                            {row.name}
                        </div>

                        <small className="text-muted">
                            {row.email}
                        </small>
                    </div>

                </div>
            ),
        },

        {
            name: "Rating",
            selector: (row) => row.rating,
            sortable: true,
            center: true,

            cell: (row) => (
                <div>
                    <StarRating rating={row.rating} size={13} />

                    <small className="text-muted">
                        {row.rating}.0 / 5
                    </small>
                </div>
            ),
        },

        {
            name: "Comment",
            selector: (row) => row.comment,
            grow: 3,
            wrap: true,

            cell: (row) => (
                <div className="py-2">
                    <span>
                        {row.comment.length > 75
                            ? `${row.comment.substring(0, 75)}...`
                            : row.comment}
                    </span>
                </div>
            ),
        },

        {
            name: "Verified",
            selector: (row) => row.verified,
            sortable: true,
            center: true,

            cell: (row) => (
                <Badge
                    color={row.verified ? "success" : "secondary"}
                    pill
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleVerified(row)}
                    title="Click to change verification"
                >
                    {row.verified ? (
                        <>
                            <FiCheckCircle className="me-1" />
                            Verified
                        </>
                    ) : (
                        <>
                            <FiXCircle className="me-1" />
                            Unverified
                        </>
                    )}
                </Badge>
            ),
        },

        {
            name: "Status",
            selector: (row) => row.status,
            sortable: true,
            center: true,

            cell: (row) => (
                <Badge
                    color={row.status === "Active" ? "success" : "secondary"}
                    pill
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleStatus(row)}
                    title="Click to change review status"
                >
                    {row.status}
                </Badge>
            ),
        },

        {
            name: "Date",
            selector: (row) => row.date,
            sortable: true,

            cell: (row) => (
                <small className="text-muted">
                    {formatDate(row.date)}
                </small>
            ),
        },

        {
            name: "Actions",
            right: true,
            minWidth: "110px",

            cell: (row) => (
                <div className="d-flex align-items-center gap-2">

                    <Button
                        color="primary"
                        outline
                        size="sm"
                        className="p-2 rounded-2"
                        title="Edit Review"
                        onClick={() => handleEdit(row)}
                    >
                        <FiEdit />
                    </Button>

                    <Button
                        color="danger"
                        outline
                        size="sm"
                        className="p-2 rounded-2"
                        title="Delete Review"
                        onClick={() => handleDelete(getReviewId(row))}
                    >
                        <FiTrash2 />
                    </Button>

                </div>
            ),
        },

    ];



    const ExpandedComponent = ({ data }) => (
        <ExpandedReview review={data} />
    );

    return (
        <AdminLayout>

            <Breadcrumb
                title="Product Reviews"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Products", href: "#" },
                    { label: "Reviews", href: "#" },
                ]}
            />

            <section className="py-3 py-md-4">

                <Container fluid>

                    <Card className="border-0 shadow-sm">

                        <CardBody>

                            {/* FILTERS */}

                             <Row className="mb-3">
                                <Col md={6} lg={6}>
                                    <div className="position-relative">
                                       
                                          <Input
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Search name, email or comments..."
                                        />
                                    </div>
                                </Col>

                                <Col
                                    md={6}
                                    className="text-md-end mt-3 mt-md-0"
                                >
                                    <Button
                                color="primary"
                                onClick={handleAdd}
                            >
                                <FiPlus className="me-2" />
                                Add Review
                            </Button>
                                </Col>
                            </Row>

                
                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                                <small className="text-muted">
                                    Showing {filteredReviews.length} of {reviews.length} reviews
                                </small>
                            </div>


                            <DataTable
                                columns={columns}
                                data={filteredReviews}
                                pagination
                                highlightOnHover
                                responsive
                                striped
                                expandableRows
                                expandableRowsComponent={ExpandedComponent}
                                expandableRowExpanded={(row) =>
                                    getReviewId(row) === expandedId
                                }
                                onRowExpandToggled={(expanded, row) => {
                                    setExpandedId(
                                        expanded ? getReviewId(row) : null
                                    );
                                }}
                                noDataComponent={
                                    <div className="py-5 text-center">
                                        <FiMessageSquare
                                            size={35}
                                            className="text-muted mb-3"
                                        />

                                        <h6 className="fw-bold">
                                            No Reviews Found
                                        </h6>

                                        <p className="text-muted small mb-0">
                                            No customer reviews match your filters.
                                        </p>
                                    </div>
                                }
                                paginationPerPage={10}
                                paginationRowsPerPageOptions={[5, 10, 20, 50]}
                            />

                        </CardBody>

                    </Card>



                    <ReviewFormModal
                        isOpen={modalOpen}
                        toggle={toggleModal}
                        review={selectedReview}
                        onSave={handleSave}
                    />

                </Container>

            </section>

        </AdminLayout>
    );
};

export default ProductReviewList;
