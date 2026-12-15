"use client";

import React, { useLayoutEffect, useRef } from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import gsap from "gsap";
import {
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiTruck,
} from "react-icons/fi";
import qutimg from "@/assets/images/cpu.jpg"
import Image from "next/image";

const QuoteHeroSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          duration: 0.7,
          ease: "power3.out",
        },
      });

      tl.from(".quote-breadcrumb", {
        opacity: 0,
        y: 15,
      })
        .from(
          ".quote-badge",
          {
            opacity: 0,
            x: -20,
          },
          "-=0.45"
        )
        .from(
          ".quote-title",
          {
            opacity: 0,
            y: 35,
          },
          "-=0.35"
        )
        .from(
          ".quote-description",
          {
            opacity: 0,
            y: 20,
          },
          "-=0.4"
        )
        .from(
          ".quote-line",
          {
            scaleX: 0,
            transformOrigin: "left center",
          },
          "-=0.4"
        )
        .from(
          ".quote-image",
          {
            opacity: 0,
            x: 50,
            scale: 0.94,
          },
          "-=0.5"
        )
        .from(
          ".quote-chip",
          {
            opacity: 0,
            scale: 0.7,
            y: 15,
            stagger: 0.12,
          },
          "-=0.35"
        );

      gsap.to(".quote-chip-one", {
        y: -7,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".quote-chip-two", {
        y: 7,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".quote-chip-three", {
        y: -5,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-light text-dark overflow-hiddenv py-5 "
    >
      <Container >

        <Row className="align-items-center">
          <Col lg="6" className="my-2">
            <div className="pe-lg-4 ">
              <div className="badge badge-primary d-inline-flex align-items-center gap-2  rounded-pill  mb-3">
                <span className=" rounded-circle p-1">
                  <FiCheck size={14} className="d-block text-white" />
                </span>

                <span className="small fw-bold text-white">
                  GET A QUOTE
                </span>
              </div>

              <h1 className=" fw-bold mb-2">
                Get Your Free,
                <br />
                No-Obligation IT{" "}
                <span className="text-st">Quote</span>
              </h1>

              <p className=" mb-2">
                Tell us a bit about your business and what you need — we'll
                put together
                <br className="d-none d-md-block" />
                a tailored quote within one business day.
              </p>

              <p className="mb-3">
                Whether you're upgrading your network, sourcing IT hardware, or planning
                a complete infrastructure setup, our team will help you find the right
                solution to match your requirements and budget.
              </p>

              <div className="quote-line bg-primary mb-3" style={{ width: "65px", height: "2px" }} />
            </div>
          </Col>

          <Col lg="6" className="my-2 ">
            <div className="position-relative mx-auto">
              {/* MAIN IMAGE */}
              <div className="quote-image position-relative">
                <Image
                  src={qutimg}
                  alt="IT infrastructure"
                  className="img-fluid w-100 rounded-4 shadow gsap-float"
                />
              </div>

              {/* FREE QUOTE */}
              <div className="quote-chip quote-chip-one position-absolute top-0 start-0 translate-middle-y ms-2">
                <Card className="border-0 shadow rounded-3 bg-white">
                  <CardBody className="d-flex align-items-center gap-2 px-3 py-2">
                    <div className="st-bg text-white rounded-2 px-3 py-2">
                      <FiCheck size={15} />
                    </div>

                    <div>
                      <div className="small fw-bold text-dark">
                        Free quote
                      </div>

                      <div className=" small">
                        No obligation
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>

              {/* TAILORED PRICING */}
              <div className="quote-chip quote-chip-two position-absolute top-0 end-0 me-2 mt-4">
                <Card className="border-0 shadow rounded-3 bg-white">
                  <CardBody className="d-flex align-items-center gap-2 px-3 py-2">
                    <div className="st-bg text-white rounded-2 px-3 py-2">
                      <FiClock size={15} />
                    </div>

                    <div>
                      <div className="small fw-bold text-dark">
                        Tailored pricing
                      </div>

                      <div className=" small">
                        Within one business day
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>

              {/* WORLDWIDE DELIVERY */}
              <div className="quote-chip quote-chip-three position-absolute bottom-0 start-0 ms-3 mb-2">
                <Card className="border-0 shadow rounded-3 bg-white">
                  <CardBody className="d-flex align-items-center gap-2 px-3 py-2">
                    <div className="st-bg text-white rounded-2 px-3 py-2">
                      <FiTruck size={15} />
                    </div>

                    <div>
                      <div className="small fw-bold text-dark">
                        Worldwide delivery
                      </div>

                      <div className=" small">
                        Available · 3-5 days
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default QuoteHeroSection;