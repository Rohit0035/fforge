"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
    Pagination,
    Autoplay,
    EffectFade,
} from "swiper/modules";
import gsap from "gsap";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import desktop1 from "@/assets/images/slider-1.png";
import tablet1 from "@/assets/images/mobile-banner1.png";
import mobile1 from "@/assets/images/mobile-banner1.png";

import desktop2 from "@/assets/images/slider-1.png";
import tablet2 from "@/assets/images/mobile-banner1.png";
import mobile2 from "@/assets/images/mobile-banner1.png";

// import desktop3 from "@/assets/images/slider-3-desktop.png";
// import tablet3 from "@/assets/images/slider-3-tablet.png";
// import mobile3 from "@/assets/images/slider-3-mobile.png";

const slides = [
    {
        id: 1,
        desktop: desktop1,
        tablet: tablet1,
        mobile: mobile1,
        alt: "Slider one",
    },
    {
        id: 2,
        desktop: desktop2,
        tablet: tablet2,
        mobile: mobile2,
        alt: "Slider two",
    },
    //   {
    //     id: 3,
    //     desktop: desktop3,
    //     tablet: tablet3,
    //     mobile: mobile3,
    //     alt: "Slider three",
    //   },
];

const HeroImageSlider = () => {
    const swiperRef = useRef(null);

    const animateSlide = (swiper) => {
        const activeSlide = swiper.slides[swiper.activeIndex];

        if (!activeSlide) return;

        const image = activeSlide.querySelector(".hero-image");

        if (!image) return;

        gsap.killTweensOf(image);

        gsap.fromTo(
            image,
            {
                opacity: 0,
                y: 30,
            },
            {
                opacity: 1,
                y: 0,
                duration: 1.4,
                ease: "power3.out",
            }
        );
    };

    return (
        <section className="w-100 overflow-hidden py-0">
            <Swiper
                modules={[Pagination, Autoplay, EffectFade]}
                effect="fade"
                fadeEffect={{
                    crossFade: true,
                }}
                loop
                speed={1200}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;

                    setTimeout(() => {
                        animateSlide(swiper);
                    }, 100);
                }}
                onSlideChangeTransitionStart={(swiper) => {
                    animateSlide(swiper);
                }}
                className="w-100"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <picture className="d-block w-100 overflow-hidden">
                            {/* Mobile */}
                            <source
                                media="(max-width: 767px)"
                                srcSet={slide.mobile.src}
                            />

                            {/* Tablet */}
                            <source
                                media="(max-width: 1199px)"
                                srcSet={slide.tablet.src}
                            />

                            {/* Desktop */}
                            <Image
                                src={slide.desktop}
                                alt={slide.alt}
                                width={1920}
                                height={800}
                                priority={slide.id === 1}
                                className="hero-image d-block w-100 img-fluid"
                                sizes="100vw"
                                style={{
                                    transform: "scale(1.12)",
                                    transformOrigin: "center center",
                                }}
                            />
                        </picture>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default HeroImageSlider;
