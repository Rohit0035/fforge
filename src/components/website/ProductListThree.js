
"use client";

import React, { useEffect, useState } from "react";
import { Container } from "reactstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "@/components/website/common/ProductCard";
import api from "@/utils/axios";

const ProductListThree = ({ categoryId = null }) => {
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
                        ...(categoryId && { category: categoryId }),
                    },
                });

                if (response.data.success) {
                    setProducts(response.data.products || []);
                } else {
                    setProducts([]);
                }
            } catch (err) {
                console.error("Error fetching products:", err);
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [categoryId]);

    const formattedProducts = products.map((product) => ({
        ...product,
        id: product._id,
        brand: product.brand || "",
        model: product.sku || product.reference || "",
        name: product.name,
        image: product.productImages?.[0] || null,
    }));

    return (
        <section className="py-4 bg-white">
            <Container>
                <div className="mb-4">
                    <div className="text-uppercase fw-semibold small mb-1 text-st">
                        Data Center & Connectivity
                    </div>

                    <h3 className="fw-bold mb-2">
                        Infrastructure Built for What’s Next
                    </h3>

                    <p className="mb-0">
                        Complete optics, cabling, connectivity, and power solutions for
                        modern IT infrastructure.
                    </p>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : error ? (
                    <p className="text-danger text-center py-4">{error}</p>
                ) : formattedProducts.length === 0 ? (
                    <p className="text-center py-4">No products found.</p>
                ) : (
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
                        {formattedProducts.map((product) => (
                            <SwiperSlide key={product.id} className="h-auto">
                                <ProductCard product={product} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </Container>
        </section>
    );
};

export default ProductListThree;
