
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
    Card,
    CardHeader,
    CardBody,
    Badge,
    Button,
} from "reactstrap";
import {
    FaArrowRight,
    FaRegClock,
    FaCheck,
    FaInbox,
} from "react-icons/fa6";

const LatestEnquiries = ({
    enquiries = [],
    loading = false,
}) => {
    const router = useRouter();

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "done":
            case "completed":
                return "success";
            case "new":
                return "warning";
            case "read":
                return "info";
            default:
                return "secondary";
        }
    };

    return (
        <Card className="border-0 rounded-4 shadow-sm h-100 overflow-hidden">
            <CardHeader className="bg-white border-bottom px-3 py-3">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h5 className="fw-bold text-dark mb-0">
                            Latest enquiries
                        </h5>
                        <small className="text-muted">
                            Recent customer requests
                        </small>
                    </div>

                    <Button
                        color="link"
                        className="text-st text-decoration-none fw-semibold p-0 d-flex align-items-center gap-2"
                        onClick={() => router.push("/admin/enquiries")}
                    >
                        View all <FaArrowRight size={13} />
                    </Button>
                </div>
            </CardHeader>

            <CardBody className="p-2">
                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border spinner-border-sm text-primary" />
                        <p className="small text-muted mt-2">
                            Loading enquiries...
                        </p>
                    </div>
                ) : enquiries.length === 0 ? (
                    <div className="text-center py-5">
                        <FaInbox
                            size={28}
                            className="text-muted mb-2"
                        />
                        <p className="text-muted mb-0">
                            No enquiries found
                        </p>
                    </div>
                ) : (
                    <div className="d-flex flex-column">
                        {enquiries.map((enquiry, index) => {
                            const isDone = [
                                "done",
                                "completed",
                            ].includes(
                                enquiry.status?.toLowerCase()
                            );

                            const name =
                                enquiry.name || "Unknown customer";

                            const initials = name
                                .split(" ")
                                .filter(Boolean)
                                .slice(0, 2)
                                .map((part) => part[0])
                                .join("")
                                .toUpperCase();

                            return (
                                <div
                                    key={enquiry._id}
                                    className={`d-flex align-items-center gap-3 py-2 ${
                                        index !== enquiries.length - 1
                                            ? "border-bottom"
                                            : ""
                                    }`}
                                >
                                    <div
                                        className="rounded-circle bg-light text-secondary d-flex align-items-center justify-content-center flex-shrink-0 fw-bold"
                                        style={{
                                            width: 42,
                                            height: 42,
                                        }}
                                    >
                                        {initials}
                                    </div>

                                    <div className="flex-grow-1 overflow-hidden">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.push(
                                                    `/admin/enquiries/${enquiry._id}`
                                                )
                                            }
                                            className="btn btn-link text-decoration-none text-start text-dark fw-semibold p-0 text-truncate d-block"
                                            style={{
                                                maxWidth: "100%",
                                            }}
                                        >
                                            {name}
                                        </button>

                                        <div className="small text-muted text-truncate">
                                            {enquiry.serviceInterested || "No message"}
                                        </div>
                                    </div>

                                    <Badge
                                        color={getStatusColor(enquiry.status)}
                                        pill
                                        className="px-3 py-2 flex-shrink-0"
                                    >
                                        {isDone ? (
                                            <FaCheck
                                                className="me-1"
                                                size={10}
                                            />
                                        ) : (
                                            <FaRegClock
                                                className="me-1"
                                                size={10}
                                            />
                                        )}

                                        {enquiry.status || "Pending"}
                                    </Badge>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardBody>
        </Card>
    );
};

export default LatestEnquiries;
