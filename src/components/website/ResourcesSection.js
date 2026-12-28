"use client";

import Link from "next/link";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Badge,
} from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
  FaArrowRight,
  FaBookOpen,
} from "react-icons/fa";

import { resourcesData } from "@/data/resourcesData";

const ResourcesSection = () => {
  return (
    <section className="py-5 bg-white overflow-hidden">
      <Container>

        {/* Section Heading */}
        <Row className="align-items-end mb-4 mb-lg-5">
          <Col lg="8" data-aos="zoom-in">
            <Badge
              color="light"
              className="border text-brand-gradient rounded-pill px-3 py-2 mb-3"
            >
              KNOWLEDGE THAT MOVES YOU FORWARD
            </Badge>

            <h2 className="fw-bold text-dark mb-3">
              Insights, Ideas &
              <span className="text-primary"> Resources.</span>
            </h2>

            <p className="text-secondary mb-0">
              Explore expert insights, practical guides, and fresh
              perspectives designed to help your business adapt,
              innovate, and grow.
            </p>
          </Col>

          <Col
            lg="4"
            className="text-lg-end mt-4 mt-lg-0"
            data-aos="zoom-in"
          >
            <Link
              href="/resources/"
              className="btn btn-primary rounded-pill px-4 py-3 fw-semibold"
            >
              Explore All Resources
              <FaArrowRight className="ms-2" />
            </Link>
          </Col>
        </Row>

        {/* Resources Swiper */}
        <div data-aos="zoom-in">
          <Swiper
            modules={[Navigation]}
            navigation
            loop={resourcesData.length > 4}
            speed={700}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
          >
            {resourcesData.map((item, index) => {
              const slug = Array.isArray(item.slug)
                ? item.slug.join("/")
                : item.slug;

              const resourceLink = `/resources/${slug.replace(/^\/+|\/+$/g, "")}/`;

              const title = item.title || item.hero?.title;
              const description =
                item.description || item.hero?.description;
              const category = item.category || item.hero?.category;
              const image = item.image || item.hero?.image;
              const icon = item.icon || <FaBookOpen />;

              return (
                <SwiperSlide
                  key={item.slug}
                  className="h-auto"
                >
                  <Card
                    className="h-100 border-0 rounded-4 bg-light shadow-sm"
                    data-aos="zoom-in"
                    data-aos-delay={index * 70}
                  >
                    <CardBody className="p-3 d-flex flex-column">

                      {/* Resource Image */}
                      <div className="ratio ratio-4x3 mb-4 overflow-hidden rounded-3">
                        {image && (
                          <img
                            src={image}
                            alt={item.imageAlt || title}
                            className="w-100 h-100 object-fit-cover rounded-3"
                            loading="lazy"
                          />
                        )}
                      </div>

                      {/* Category */}
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="text-st">
                          {icon}
                        </span>

                        <span className="small fw-semibold text-st">
                          {category}
                        </span>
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
                        {title}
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
                        {description}
                      </p>


                      {/* Read More */}
                      <div className="mt-auto pt-3 border-top">
                        <Link
                          href={resourceLink}
                          className="text-st small fw-semibold text-decoration-none d-inline-flex align-items-center"
                        >
                          Read More
                          <FaArrowRight className="ms-2" />
                        </Link>
                      </div>

                    </CardBody>
                  </Card>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

      </Container>
    </section>
  );
};

export default ResourcesSection;