
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
    Container,
    Row,
    Col,
} from "reactstrap";

import {
    FiArrowRight,
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import ProductCard from "@/components/website/common/ProductCard";
import api from "@/utils/axios";

import "swiper/css";
import "swiper/css/navigation";

const RelatedProducts = ({
    title = "Related Products",
    subtitle = "Explore more products related to your current selection.",
    product,
}) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const categoryId =
            product?.category?._id || product?.category;

        if (!categoryId || !product?._id) return;

        const fetchRelatedProducts = async () => {
            try {
                setLoading(true);

                const params = new URLSearchParams();

                params.set("category", categoryId);
                params.set("limit", "6");

                const response = await api.get(
                    `/website/products?${params.toString()}`
                );

                if (response.data.success) {
                    const relatedProducts = (
                        response.data.products || []
                    )
                        .filter(
                            (item) => item._id !== product._id
                        )
                        .slice(0, 6)
                        .map((item) => ({
                            ...item,
                            id: item._id,
                            model:
                                item.sku ||
                                item.reference ||
                                "",
                            image:
                                item.productImages?.[0] ||
                                item.thumbnails?.[0] ||
                                null,
                            categoryName:
                                item.category?.name || "",
                        }));

                    setProducts(relatedProducts);
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error(
                    "Error fetching related products:",
                    error
                );
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchRelatedProducts();
    }, [product?._id, product?.category]);

    if (loading) {
        return (
            <section className="py-5 bg-light">
                <Container className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                </Container>
            </section>
        );
    }

    if (products.length === 0) return null;

    return (
        <section className="py-5 bg-light">
            <Container>
                <Row className="align-items-end mb-4">
                    <Col md="8">
                        <span className="text-primary fw-semibold text-uppercase small">
                            You may also like
                        </span>

                        <h3 className="fw-bold mt-2 mb-2">
                            {title}
                        </h3>

                        <p className="mb-0">
                            {subtitle}
                        </p>
                    </Col>

                    <Col
                        md="4"
                        className="text-md-end mt-3 mt-md-0"
                    >
                        <Link
                            href={
                                product?.category?.slug
                                    ? `/product?category=${product.category.slug}`
                                    : "/product"
                            }
                            className="text-primary fw-semibold text-decoration-none"
                        >
                            View All Products
                            <FiArrowRight
                                className="ms-2"
                                size={17}
                            />
                        </Link>
                    </Col>
                </Row>

                <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        576: {
                            slidesPerView: 2,
                        },
                        768: {
                            slidesPerView: 3,
                        },
                        1200: {
                            slidesPerView: 4,
                        },
                    }}
                >
                    {products.map((item) => (
                        <SwiperSlide key={item._id}>
                            <ProductCard product={item} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Container>
        </section>
    );
};

export default RelatedProducts;
