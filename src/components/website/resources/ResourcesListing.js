"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
    Row,
    Col,
    Card,
    CardBody,
    Pagination,
    PaginationItem,
    PaginationLink,
} from "reactstrap";

import {
    FaArrowRight,
    FaRegClock,
    FaAngleLeft,
    FaAngleRight,
} from "react-icons/fa";

import { resourcesData } from "@/data/resourcesData";

const ITEMS_PER_PAGE = 8;

const ResourcesListing = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(resourcesData.length / ITEMS_PER_PAGE);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const currentResources = resourcesData.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    return (
        <>
            {/* Resources Grid */}
            <Row className="g-4">
                {currentResources.map((resource) => (
                    <Col lg="3" md="6" key={resource.slug}>
                        <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                            {/* Resource Image */}
                            <div className="position-relative overflow-hidden">
                                <Image
                                    src={resource.image}
                                    alt={resource.title}
                                    width={600}
                                    height={380}
                                    className="w-100 object-fit-cover"
                                />
                            </div>

                            <CardBody className="p-4 d-flex flex-column">

                                {/* Category & Type */}
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <span className="badge bg-light text-st">
                                        {resource.category}
                                    </span>

                                    <small className="text-secondary">
                                        {resource.type}
                                    </small>
                                </div>

                                <h3
                                    className="h5 fw-bold mb-2"
                                    style={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 1,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        // minHeight: "3rem",
                                    }}
                                >
                                    {resource.title}
                                </h3>

                                <p className="text-secondary mb-2 small"
                                    style={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        minHeight: "4.5rem",
                                    }}
                                >
                                    {resource.description}
                                </p>

                                {/* Read Time & Date */}
                                <div className="d-flex align-items-center text-secondary small mb-4">
                                    <FaRegClock className="me-2" />

                                    {resource.readTime}

                                    <span className="mx-2">·</span>

                                    {resource.date}
                                </div>

                                {/* Read More */}
                                <div className="mt-auto">
                                    <Link
                                        href={`/resources/${resource.slug}/`}
                                        className="p-0 text-decoration-none fw-bold text-st small"
                                    >
                                        Read More
                                        <FaArrowRight className="ms-2 text-st" />
                                    </Link>
                                </div>

                            </CardBody>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="d-flex justify-content-center align-items-center mt-5">
                    <Pagination className="mb-0 flex-wrap">

                        {/* Previous */}
                        <PaginationItem disabled={currentPage === 1}>
                            <PaginationLink
                                previous
                                onClick={() => handlePageChange(currentPage - 1)}
                                aria-label="Previous page"
                            >
                                <FaAngleLeft />
                            </PaginationLink>
                        </PaginationItem>

                        {/* Page Numbers */}
                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <PaginationItem
                                key={page}
                                active={currentPage === page}
                            >
                                <PaginationLink
                                    onClick={() => handlePageChange(page)}
                                >
                                    {page}
                                </PaginationLink>
                            </PaginationItem>
                        ))}

                        {/* Next */}
                        <PaginationItem disabled={currentPage === totalPages}>
                            <PaginationLink
                                next
                                onClick={() => handlePageChange(currentPage + 1)}
                                aria-label="Next page"
                            >
                                <FaAngleRight />
                            </PaginationLink>
                        </PaginationItem>

                    </Pagination>
                </div>
            )}

            {/* Results Information */}
            <div className="text-center text-secondary small mt-3">
                Showing {startIndex + 1}–
                {Math.min(startIndex + ITEMS_PER_PAGE, resourcesData.length)}
                {" "}of {resourcesData.length} resources
            </div>
        </>
    );
};

export default ResourcesListing;