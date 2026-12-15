"use client";

import React from "react";
import { Pagination, PaginationItem, PaginationLink } from "reactstrap";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const ProductPagination = ({
  currentPage,
  totalPages,
  setCurrentPage,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="d-flex justify-content-center mt-5">
      <Pagination className="mb-0">

        <PaginationItem disabled={currentPage === 1}>
          <PaginationLink
            previous
            onClick={() =>
              setCurrentPage((page) => Math.max(1, page - 1))
            }
          >
            <FiChevronLeft />
          </PaginationLink>
        </PaginationItem>

        {Array.from(
          { length: totalPages },
          (_, index) => index + 1
        ).map((page) => (
          <PaginationItem
            key={page}
            active={page === currentPage}
          >
            <PaginationLink
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem disabled={currentPage === totalPages}>
          <PaginationLink
            next
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1)
              )
            }
          >
            <FiChevronRight />
          </PaginationLink>
        </PaginationItem>

      </Pagination>
    </div>
  );
};

export default ProductPagination;