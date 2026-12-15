import React from "react";
import { Container, Row, Col } from "reactstrap";

const ProductHero = () => {
    return (
        <section className="gradient-bg-dark py-3">
            <Container>
                <Row>
                    <Col xs="12">
                        <div className="text-center py-4">
                            <h2 className="fw-bold mb-3 text-white">
                                Explore All Products
                            </h2>

                            <p
                                className=" mx-auto mb-0 text-white"
                                style={{ maxWidth: "650px" }}
                            >
                                Discover our carefully selected collection of
                                premium products, trending essentials and
                                everyday favorites.
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ProductHero;
