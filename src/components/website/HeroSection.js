
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Container, Row, Col } from "reactstrap";
import { FaArrowRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Pagination,
  Autoplay,
  EffectFade,
} from "swiper/modules";
import gsap from "gsap";
import Link from "next/link";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import HeroFeatures from "@/components/website/common/HeroFeatures";
import api from "@/utils/axios";

const HeroSection = () => {
  const swiperRef = useRef(null);

  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch hero slides from API
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await api.get("/website/hero-slides");
        console.log(response)
        if (!response.data.success) {
          throw new Error(response.data.message || "Failed to fetch slides");
        }

        setSlides(response.data.slides || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching hero slides:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSlides();
  }, []);

  // GSAP animation
  const animateSlide = (swiper) => {
    if (!swiper || !swiper.slides) return;

    const activeSlide = swiper.slides[swiper.activeIndex];

    if (!activeSlide) return;

    const image = activeSlide.querySelector(".hero-image");
    const subtitle = activeSlide.querySelector(".hero-subtitle");
    const title = activeSlide.querySelector(".hero-title");
    const description = activeSlide.querySelector(".hero-description");
    const buttons = activeSlide.querySelectorAll(".hero-button");

    const elements = [
      image,
      subtitle,
      title,
      description,
      ...buttons,
    ].filter(Boolean);

    gsap.killTweensOf(elements);

    const tl = gsap.timeline();

    if (image) {
      gsap.fromTo(
        image,
        {
          scale: 1.03,
          xPercent: -0.5,
        },
        {
          scale: 1,
          xPercent: 0.5,
          duration: 5,
          ease: "power1.out",
        }
      );
    }

    if (subtitle) {
      tl.fromTo(
        subtitle,
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    }

    if (title) {
      tl.fromTo(
        title,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.25"
      );
    }

    if (description) {
      tl.fromTo(
        description,
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.3"
      );
    }

    if (buttons.length) {
      tl.fromTo(
        buttons,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.25"
      );
    }
  };

  if (loading) {
    return null;
  }

  if (!slides.length) {
    return null;
  }

  return (
    <section className="w-100 overflow-hidden py-0">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        loop={slides.length > 1}
        speed={1000}
        autoplay={
          slides.length > 1
            ? {
                delay: 5000,
                disableOnInteraction: false,
              }
            : false
        }
        pagination={{
          clickable: true,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          animateSlide(swiper);
        }}
        onSlideChangeTransitionStart={animateSlide}
        className="w-100"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide._id}>
            <div
              className="position-relative w-100 overflow-hidden"
              style={{
                padding: "40px 0px",
              }}
            >
              {/* Dynamic background image */}
              {slide.image && (
                <Image
                  src={slide.image}
                  alt={slide.headline}
                  fill
                  priority={index === 0}
                  unoptimized
                  className="hero-image object-fit-cover"
                  sizes="100vw"
                />
              )}

              {/* Overlay */}
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  backgroundColor: "rgb(8 12 19 / 68%)",
                  zIndex: 1,
                }}
              />

              <Container
                className="position-relative h-100"
                style={{
                  zIndex: 2,
                }}
              >
                <Row className="h-100 align-items-center">
                  <Col
                    xs="12"
                    sm="11"
                    md="9"
                    lg="7"
                    xl="6"
                    className="hero-content text-white"
                  >
                    {/* Label */}
                    <div className="hero-subtitle small text-uppercase fw-semibold mb-3">
                      {slide.label}
                    </div>

                    {/* Headline */}
                    <h1
                      className="hero-title text-white fw-bold mb-3"
                      style={{
                        lineHeight: 1.1,
                      }}
                    >
                      {slide.headline}
                    </h1>

                    {/* Description */}
                    <p
                      className="hero-description text-white mb-4"
                      style={{
                        maxWidth: "620px",
                      }}
                    >
                      {slide.subtext}
                    </p>

                    {/* Buttons */}
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      <Link
                        href="/about"
                        className="btn btn-primary hero-button"
                      >
                        About More
                        <FaArrowRight
                          size={14}
                          className="ms-2"
                        />
                      </Link>

                      <Link
                        href="/product"
                        className="btn btn-primary hero-button"
                      >
                        Browse Products
                        <FaArrowRight
                          size={14}
                          className="ms-2"
                        />
                      </Link>
                    </div>

                    <HeroFeatures />
                  </Col>
                </Row>
              </Container>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSection;
