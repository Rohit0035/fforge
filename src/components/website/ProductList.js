
"use client";

import React, { useEffect, useState } from "react";
import { Container } from "reactstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Spinner } from "react-bootstrap";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "@/components/website/common/ProductCard";
import api from "@/utils/axios";

const ProductList = ({ categoryId = null }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/website/products", {
                    params: {
                        limit: 20,
                        ...(categoryId && {
                            category: categoryId,
                        }),
                    },
                });

                if (!response.data.success) {
                    throw new Error(
                        response.data.message || "Failed to fetch products"
                    );
                }

                setProducts(response.data.products || []);

            } catch (error) {
                console.error("Error fetching products:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load products. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [categoryId]);

    // Loading state
    if (loading) {
        return (
            <section className="py-5 bg-white">
                <Container className="text-center">
                    <Spinner animation="border" variant="primary" />
                    <p className="mt-2 mb-0">Loading products...</p>
                </Container>
            </section>
        );
    }

    // Error state
    if (error) {
        return (
            <section className="py-5 bg-white">
                <Container>
                    <p className="text-danger text-center mb-0">
                        {error}
                    </p>
                </Container>
            </section>
        );
    }

    // Empty state
    if (!products.length) {
        return (
            <section className="py-5 bg-white">
                <Container>
                    <p className="text-center mb-0">
                        No products available at the moment.
                    </p>
                </Container>
            </section>
        );
    }

    return (
        <section className="py-4 bg-white">
            <Container>

                <div className="mb-4">
                    <div className="text-uppercase fw-semibold small mb-1 text-st">
                        {categoryId
                            ? products[0]?.category?.name || "Products"
                            : "Our Products"}
                    </div>

                    <h3 className="fw-bold mb-2">
                        Powering Every Connection
                    </h3>

                    <p className="mb-0">
                        Enterprise-grade products built for performance,
                        security, and reliability.
                    </p>
                </div>

                <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={20}
                    speed={800}
                    slidesPerView={1}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 15,
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        1200: {
                            slidesPerView: 4,
                            spaceBetween: 20,
                        },
                    }}
                    className="w-100"
                >
                    {products.map((product) => {
                        // Convert API data into ProductCard format
                        const productData = {
                            ...product,
                            id: product._id,
                            model: product.sku,
                            image: product.productImages?.[0] || null,
                        };

                        return (
                            <SwiperSlide
                                key={product._id}
                                className="h-auto"
                            >
                                <ProductCard product={productData} />
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                {/* <div className="text-center mt-4">
                    <Link
                        href="/product"
                        className="btn btn-primary"
                    >
                        View All Products
                    </Link>
                </div> */}

            </Container>
        </section>
    );
};

export default ProductList;
