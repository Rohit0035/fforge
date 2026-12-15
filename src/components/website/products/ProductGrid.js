"use client";

import React from "react";
import { Row, Col } from "reactstrap";
import ProductCard from "@/components/website/common/ProductCard";

const ProductGrid = ({ products }) => {
  if (!products.length) {
    return (
      <div className="text-center py-5">
        <div className="display-5 mb-3">🔎</div>

        <h4 className="fw-bold">
          No products found
        </h4>

        <p className="text-muted mb-0">
          Try changing your search or filter options.
        </p>
      </div>
    );
  }

  return (
    <Row className="">
      {products.map((product) => (
        <Col
          key={product.id}
          xs="12"
          sm="6"
          lg="4"
          xl="4"
          className="mb-3"
        >
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductGrid;