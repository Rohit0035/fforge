
"use client";

import React, { useRef, useEffect, useState } from "react";
import { Container } from "reactstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import gsap from "gsap";

import "swiper/css";
import "swiper/css/navigation";

import Image from "next/image";
import Link from "next/link";

import api from "@/utils/axios";

const CategorySection = () => {
    const swiperRef = useRef(null);
    const autoSlideRef = useRef(null);

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch categories from API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get("/website/categories");

                if (!response.data.success) {
                    throw new Error(
                        response.data.message || "Failed to fetch categories"
                    );
                }

                setCategories(response.data.categories || []);
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    // GSAP automatic slider
    useEffect(() => {
        if (loading || categories.length <= 1) return;

        const nextSlide = () => {
            if (swiperRef.current && !swiperRef.current.destroyed) {
                swiperRef.current.slideNext();
            }
        };

        autoSlideRef.current = gsap.delayedCall(3, function repeat() {
            nextSlide();

            autoSlideRef.current = gsap.delayedCall(3, repeat);
        });

        return () => {
            autoSlideRef.current?.kill();
        };
    }, [loading, categories.length]);

    if (loading) {
        return null;
    }

    if (!categories.length) {
        return null;
    }

    return (
        <section className="bg-light py-4" data-aos="zoom-in">
            <Container>
                <div className="rounded">
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        loop={categories.length > 5}
                        slidesPerView={5}
                        spaceBetween={20}
                        speed={800}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        onBeforeDestroy={() => {
                            swiperRef.current = null;
                        }}
                        className="w-100"
                        breakpoints={{
                            0: {
                                slidesPerView: 2,
                                spaceBetween: 10,
                            },
                            576: {
                                slidesPerView: 3,
                                spaceBetween: 15,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 20,
                            },
                            1200: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                        }}
                    >
                        {categories.map((category) => (
                            <SwiperSlide key={category._id}>
                                <div className="d-flex flex-column align-items-center text-center">
                                    <Link
                                        href={`/product?category=${category._id}`}
                                        className="text-center"
                                    >
                                        {category.image && (
                                            <Image
                                                src={category.image}
                                                alt={category.name || "Category"}
                                                width={100}
                                                height={100}
                                                unoptimized
                                                className="rounded-circle border border-primary p-1 mx-auto"
                                                style={{
                                                    width: "100px",
                                                    height: "100px",
                                                    objectFit: "cover",
                                                }}
                                            />
                                        )}

                                        <h6 className="mt-2 text-nowrap">
                                            {category.name}
                                        </h6>
                                    </Link>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </Container>
        </section>
    );
};

export default CategorySection;
