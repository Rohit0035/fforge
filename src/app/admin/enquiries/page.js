
"use client";

import { useMemo, useState, useEffect, useCallback } from "react";

import {
    Badge,
    Button,
    Card,
    Form,
    InputGroup,
} from "react-bootstrap";

import {
    FiSearch,
    FiMail,
    FiPhone,
    FiTrash2,
    FiCheck,
    FiBriefcase,
    FiDollarSign,
    FiLayers,
} from "react-icons/fi";

import PerfectScrollbar from "react-perfect-scrollbar";
import toast from "react-hot-toast";

import api from "@/utils/axios";
import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

import "react-perfect-scrollbar/dist/css/styles.css";

// =====================================
// FILTERS
// =====================================

const filters = [
    { label: "All", value: "all" },
    { label: "New", value: "new" },
    { label: "Read", value: "read" },
    { label: "Done", value: "done" },
];

// =====================================
// HELPER FUNCTIONS
// =====================================

const getId = (enquiry) => enquiry?._id || enquiry?.id;

const normalizeStatus = (status) => {
    const value = String(status || "new").toLowerCase();

    return ["new", "read", "done"].includes(value)
        ? value
        : "new";
};

const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
};

const formatShortDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    const today = new Date();

    if (parsedDate.toDateString() === today.toDateString()) {
        return parsedDate.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
    });
};

const getStatusLabel = (status) => {
    switch (status) {
        case "new":
            return "New";
        case "read":
            return "Read";
        case "done":
            return "Done";
        default:
            return "New";
    }
};

const getStatusVariant = (status) => {
    switch (status) {
        case "new":
            return "primary";
        case "read":
            return "secondary";
        case "done":
            return "success";
        default:
            return "primary";
    }
};

// =====================================
// SEARCH HELPER
// =====================================

const matchesSearch = (enquiry, query) => {
    if (!query) return true;

    const searchableText = [
        enquiry.name,
        enquiry.email,
        enquiry.phone,
        enquiry.company,
        enquiry.serviceInterested,
        enquiry.estimateBudget,
        enquiry.projectDetails,
        enquiry.status,
    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

    return searchableText.includes(query);
};

// =====================================
// ENQUIRIES PAGE
// =====================================

const EnquiriesPage = () => {

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    const [activeId, setActiveId] = useState(null);
    const [activeFilter, setActiveFilter] = useState("all");
    const [search, setSearch] = useState("");

    // =====================================
    // FETCH ENQUIRIES
    // =====================================

    const fetchMessages = useCallback(async () => {
        try {
            setLoading(true);

            const res = await api.get("/enquiry");

            const responseData = res.data?.data ?? res.data;

            const messageList = Array.isArray(responseData)
                ? responseData
                : responseData?.enquiries ||
                  responseData?.messages ||
                  [];

            setMessages(
                messageList.map((item) => ({
                    ...item,
                    status: normalizeStatus(item.status),
                }))
            );

        } catch (error) {
            console.error("Fetch enquiries error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to fetch enquiries."
            );

        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMessages();
    }, [fetchMessages]);

    // =====================================
    // SEARCH AND FILTER
    // =====================================

    const filteredMessages = useMemo(() => {
        const query = search.trim().toLowerCase();

        return messages.filter((message) => {
            const matchesFilter =
                activeFilter === "all" ||
                message.status === activeFilter;

            return (
                matchesFilter &&
                matchesSearch(message, query)
            );
        });

    }, [messages, activeFilter, search]);

    // =====================================
    // FILTER COUNTS
    // =====================================

    const counts = useMemo(() => ({
        all: messages.length,

        new: messages.filter(
            (message) => message.status === "new"
        ).length,

        read: messages.filter(
            (message) => message.status === "read"
        ).length,

        done: messages.filter(
            (message) => message.status === "done"
        ).length,

    }), [messages]);

    // =====================================
    // SELECTED ENQUIRY
    // =====================================

    const selectedMessage =
        filteredMessages.find(
            (message) =>
                String(getId(message)) === String(activeId)
        ) ||
        filteredMessages[0] ||
        null;

    // =====================================
    // AUTO SELECT FIRST AVAILABLE ENQUIRY
    // =====================================

    useEffect(() => {
        const isVisible = filteredMessages.some(
            (message) =>
                String(getId(message)) === String(activeId)
        );

        if (!isVisible) {
            setActiveId(
                filteredMessages.length
                    ? getId(filteredMessages[0])
                    : null
            );
        }

    }, [filteredMessages, activeId]);

    // =====================================
    // SELECT FILTER
    // =====================================

    const selectFilter = (value) => {
        setActiveFilter(value);

        const query = search.trim().toLowerCase();

        const nextMessages = messages.filter((message) => {
            const matchesFilter =
                value === "all" ||
                message.status === value;

            return (
                matchesFilter &&
                matchesSearch(message, query)
            );
        });

        setActiveId(
            nextMessages.length
                ? getId(nextMessages[0])
                : null
        );
    };

    // =====================================
    // SELECT ENQUIRY
    // =====================================

    const selectMessage = (message) => {
        setActiveId(getId(message));
    };

    // =====================================
    // UPDATE ENQUIRY STATUS
    // =====================================

    const updateMessageStatus = async (status) => {
        if (!selectedMessage || actionLoading) return;

        const id = getId(selectedMessage);

        try {
            setActionLoading(true);

            await api.put(`/enquiry/${id}`, {
                status,
            });

            setMessages((previous) =>
                previous.map((message) =>
                    String(getId(message)) === String(id)
                        ? {
                            ...message,
                            status,
                        }
                        : message
                )
            );

            toast.success(
                status === "read"
                    ? "Enquiry marked as read."
                    : "Enquiry marked as done."
            );

        } catch (error) {
            console.error("Update enquiry status error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to update enquiry status."
            );

        } finally {
            setActionLoading(false);
        }
    };

    // =====================================
    // MARK AS READ
    // =====================================

    const markAsRead = () => {
        updateMessageStatus("read");
    };

    // =====================================
    // MARK AS DONE
    // =====================================

    const markAsDone = () => {
        updateMessageStatus("done");
    };

    // =====================================
    // DELETE ENQUIRY
    // =====================================

    const deleteMessage = async () => {
        if (!selectedMessage || actionLoading) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this enquiry?"
        );

        if (!confirmed) return;

        const id = getId(selectedMessage);

        const currentIndex = filteredMessages.findIndex(
            (message) =>
                String(getId(message)) === String(id)
        );

        try {
            setActionLoading(true);

            await api.delete(`/enquiry/${id}`);

            const remaining = messages.filter(
                (message) =>
                    String(getId(message)) !== String(id)
            );

            setMessages(remaining);

            const query = search.trim().toLowerCase();

            const nextVisible = remaining.filter((message) => {
                const matchesFilter =
                    activeFilter === "all" ||
                    message.status === activeFilter;

                return (
                    matchesFilter &&
                    matchesSearch(message, query)
                );
            });

            const nextIndex = Math.min(
                currentIndex,
                nextVisible.length - 1
            );

            setActiveId(
                nextIndex >= 0
                    ? getId(nextVisible[nextIndex])
                    : null
            );

            toast.success("Enquiry deleted successfully.");

        } catch (error) {
            console.error("Delete enquiry error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to delete enquiry."
            );

        } finally {
            setActionLoading(false);
        }
    };

    // =====================================
    // REPLY BY EMAIL
    // =====================================

    const replyByEmail = () => {
        if (!selectedMessage?.email) return;

        const subject = encodeURIComponent(
            `Re: Enquiry from ${selectedMessage.name || "Customer"}`
        );

        window.location.href =
            `mailto:${selectedMessage.email}?subject=${subject}`;
    };

    // =====================================
    // RENDER
    // =====================================

    return (
        <AdminLayout>

            <Breadcrumb
                title="Enquiries"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Enquiries", href: "#" },
                ]}
            />

            <section className="py-3 py-md-4">
                <div className="container">

                    <div className="row g-3">

                        {/* =====================================
                            LEFT PANEL
                        ===================================== */}

                        <div className="col-12 col-md-5">

                            <Card
                                className="rounded-4 overflow-hidden"
                                style={{
                                    height: "calc(100vh - 110px)",
                                    minHeight: "400px",
                                }}
                            >
                                <Card.Body className="p-3 d-flex flex-column overflow-hidden">

                                    {/* FILTERS */}

                                    <div
                                        className="d-flex flex-wrap align-self-start bg-body-secondary rounded-3 p-1 mb-2 gap-1"
                                        role="group"
                                    >
                                        {filters.map((filter) => (
                                            <Button
                                                key={filter.value}
                                                type="button"
                                                variant={
                                                    activeFilter === filter.value
                                                        ? "light"
                                                        : "link"
                                                }
                                                aria-pressed={
                                                    activeFilter === filter.value
                                                }
                                                onClick={() =>
                                                    selectFilter(filter.value)
                                                }
                                                className={`border-0 rounded-3 px-2 py-1 text-nowrap text-decoration-none ${
                                                    activeFilter === filter.value
                                                        ? "text-primary shadow-sm"
                                                        : "text-dark"
                                                }`}
                                            >
                                                {filter.label}

                                                <span className="ms-1">
                                                    {counts[filter.value]}
                                                </span>
                                            </Button>
                                        ))}
                                    </div>

                                    {/* SEARCH */}

                                    <InputGroup className="mb-2 flex-shrink-0">

                                        <InputGroup.Text className="bg-white border-end-0 rounded-start-3">
                                            <FiSearch
                                                size={13}
                                                className="text-dark"
                                            />
                                        </InputGroup.Text>

                                        <Form.Control
                                            type="search"
                                            placeholder="Search name, email, company..."
                                            value={search}
                                            onChange={(event) =>
                                                setSearch(event.target.value)
                                            }
                                            className="border-start-0 rounded-end-3 shadow-none"
                                        />

                                    </InputGroup>

                                    {/* ENQUIRY LIST */}

                                    <div className="flex-grow-1 overflow-hidden mt-1 position-relative">

                                        <PerfectScrollbar
                                            options={{
                                                suppressScrollX: true,
                                            }}
                                            style={{
                                                height: "100%",
                                                position: "relative",
                                            }}
                                        >

                                            {loading ? (

                                                <div className="text-center text-muted py-5">
                                                    Loading enquiries...
                                                </div>

                                            ) : filteredMessages.length === 0 ? (

                                                <div className="text-center text-muted py-5 small">
                                                    No enquiries found.
                                                </div>

                                            ) : (

                                                filteredMessages.map((message) => {

                                                    const isActive =
                                                        String(getId(message)) ===
                                                        String(getId(selectedMessage));

                                                    const date =
                                                        message.createdAt;

                                                    return (
                                                        <button
                                                            key={getId(message)}
                                                            type="button"
                                                            onClick={() =>
                                                                selectMessage(message)
                                                            }
                                                            aria-pressed={isActive}
                                                            className={`w-100 text-start px-3 py-3 mb-2 rounded-3 ${
                                                                isActive
                                                                    ? "bg-primary-subtle border-dark"
                                                                    : "bg-white border-light-subtle"
                                                            }`}
                                                            style={{
                                                                display: "block",
                                                                border: "1px solid",
                                                                borderLeft: isActive
                                                                    ? "3px solid #f39a20"
                                                                    : "3px solid transparent",
                                                                cursor: "pointer",
                                                            }}
                                                        >

                                                            <div className="d-flex justify-content-between align-items-start gap-2">

                                                                <span className="fw-semibold text-dark text-truncate">
                                                                    {message.name}
                                                                </span>

                                                                <span className="text-muted small flex-shrink-0">
                                                                    {formatShortDate(date)}
                                                                </span>

                                                            </div>

                                                            <div className="text-dark small mt-1">
                                                                {message.serviceInterested || "General Enquiry"}
                                                            </div>

                                                            <div className="text-muted small text-truncate mt-1">
                                                                {message.projectDetails || "No project details provided."}
                                                            </div>

                                                            {message.company && (
                                                                <div className="text-muted small mt-1">
                                                                    <FiBriefcase
                                                                        className="me-1"
                                                                        size={12}
                                                                    />
                                                                    {message.company}
                                                                </div>
                                                            )}

                                                            <div className="d-flex justify-content-between align-items-center mt-2">

                                                                <Badge
                                                                    bg={getStatusVariant(message.status)}
                                                                    className="fw-normal"
                                                                >
                                                                    {getStatusLabel(message.status)}
                                                                </Badge>

                                                                {message.estimateBudget && (
                                                                    <span className="text-muted small">
                                                                        {message.estimateBudget}
                                                                    </span>
                                                                )}

                                                            </div>

                                                        </button>
                                                    );
                                                })

                                            )}

                                        </PerfectScrollbar>

                                    </div>

                                </Card.Body>
                            </Card>

                        </div>

                        {/* =====================================
                            RIGHT PANEL
                        ===================================== */}

                        <div className="col-12 col-md-7">

                            {selectedMessage ? (

                                <Card className="rounded-4 h-100">

                                    <Card.Body className="p-3 p-md-4">

                                        {/* HEADER */}

                                        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">

                                            <div>
                                                <h5 className="fw-bold mb-1 text-dark">
                                                    {selectedMessage.name}
                                                </h5>

                                                <div className="text-muted small">
                                                    {selectedMessage.company || "Individual Enquiry"}
                                                </div>
                                            </div>

                                            <Badge
                                                bg={getStatusVariant(selectedMessage.status)}
                                                pill
                                                className="fw-normal px-3 py-2"
                                            >
                                                {getStatusLabel(selectedMessage.status)}
                                            </Badge>

                                        </div>

                                        <div className="text-muted small mb-3">
                                            Received on{" "}
                                            {formatDate(selectedMessage.createdAt)}
                                        </div>

                                        {/* CONTACT DETAILS */}

                                        <div className="d-flex flex-wrap gap-2 mb-4">

                                            {selectedMessage.email && (
                                                <a
                                                    href={`mailto:${selectedMessage.email}`}
                                                    className="btn btn-light btn-sm rounded-3 d-inline-flex align-items-center gap-2"
                                                >
                                                    <FiMail size={13} />
                                                    {selectedMessage.email}
                                                </a>
                                            )}

                                            {selectedMessage.phone && (
                                                <a
                                                    href={`tel:${selectedMessage.phone}`}
                                                    className="btn btn-light btn-sm rounded-3 d-inline-flex align-items-center gap-2"
                                                >
                                                    <FiPhone size={13} />
                                                    {selectedMessage.phone}
                                                </a>
                                            )}

                                        </div>

                                        {/* SERVICE */}

                                        <div className="border rounded-3 p-3 mb-3">

                                            <div className="d-flex align-items-center gap-2 text-muted small mb-2">
                                                <FiLayers size={15} />
                                                Service Interested In
                                            </div>

                                            <div className="fw-semibold text-dark">
                                                {selectedMessage.serviceInterested || "Not specified"}
                                            </div>

                                        </div>

                                        {/* ESTIMATED BUDGET */}

                                        <div className="border rounded-3 p-3 mb-3">

                                            <div className="d-flex align-items-center gap-2 text-muted small mb-2">
                                                <FiDollarSign size={15} />
                                                Estimated Budget
                                            </div>

                                            <div className="fw-semibold text-dark">
                                                {selectedMessage.estimateBudget || "Not specified"}
                                            </div>

                                        </div>

                                        {/* PROJECT DETAILS */}

                                        <div className="mb-4">

                                            <h6 className="fw-bold text-dark mb-2">
                                                Project Details
                                            </h6>

                                            <div className="border rounded-4 bg-light p-3">

                                                <p
                                                    className="mb-0 text-dark"
                                                    style={{
                                                        lineHeight: "1.7",
                                                        whiteSpace: "pre-wrap",
                                                        overflowWrap: "anywhere",
                                                    }}
                                                >
                                                    {selectedMessage.projectDetails ||
                                                        "No project details provided."}
                                                </p>

                                            </div>

                                        </div>

                                        {/* ACTION BUTTONS */}

                                        <div className="d-flex flex-wrap gap-2">

                                            {/* REPLY BY EMAIL */}

                                            <Button
                                                variant="warning"
                                                size="sm"
                                                className="rounded-3 px-3 d-inline-flex align-items-center gap-2 shadow-sm"
                                                onClick={replyByEmail}
                                                disabled={!selectedMessage.email}
                                            >
                                                <FiMail size={13} />
                                                Reply by email
                                            </Button>

                                            {/* MARK AS READ */}

                                            {selectedMessage.status === "new" && (
                                                <Button
                                                    variant="outline-primary"
                                                    size="sm"
                                                    className="rounded-3 px-3 d-inline-flex align-items-center gap-2"
                                                    onClick={markAsRead}
                                                    disabled={actionLoading}
                                                >
                                                    <FiMail size={13} />
                                                    Mark as read
                                                </Button>
                                            )}

                                            {/* MARK AS DONE */}

                                            <Button
                                                variant="outline-secondary"
                                                size="sm"
                                                className="rounded-3 px-3 d-inline-flex align-items-center gap-2"
                                                onClick={markAsDone}
                                                disabled={
                                                    actionLoading ||
                                                    selectedMessage.status === "done"
                                                }
                                            >
                                                <FiCheck size={13} />
                                                Mark as done
                                            </Button>

                                            {/* DELETE */}

                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                className="rounded-3 px-3 d-inline-flex align-items-center gap-2"
                                                onClick={deleteMessage}
                                                disabled={actionLoading}
                                            >
                                                <FiTrash2 size={13} />
                                                Delete
                                            </Button>

                                        </div>

                                    </Card.Body>

                                </Card>

                            ) : (

                                <Card className="rounded-4 h-100">

                                    <Card.Body className="p-5 text-center text-muted d-flex flex-column align-items-center justify-content-center">

                                        <FiMail
                                            size={30}
                                            className="mb-3"
                                        />

                                        <p className="mb-0">
                                            {loading
                                                ? "Loading enquiries..."
                                                : "No enquiries in this view."}
                                        </p>

                                    </Card.Body>

                                </Card>

                            )}

                        </div>

                    </div>

                </div>
            </section>

        </AdminLayout>
    );
};

export default EnquiriesPage;
