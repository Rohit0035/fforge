"use client";

import React, { useEffect, useRef } from "react";

import {
  Container,
  Row,
  Col,
  Badge,
  Button,
  Card,
  CardBody,
} from "reactstrap";

import {
  FaServer,
  FaShieldAlt,
  FaNetworkWired,
  FaTools,
  FaCheckCircle,
  FaArrowRight,
  FaHeadset,
  FaLaptopCode,
} from "react-icons/fa";

import gsap from "gsap";
import abouthero from "@/assets/images/abt-hero.jpg"
import Image from "next/image";

const AboutHero = () => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const badgeRef = useRef(null);
  const statsRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children, {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(imageRef.current, {
        x: 45,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(badgeRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.7,
        delay: 0.7,
        ease: "back.out(1.5)",
      });

      gsap.from(statsRef.current?.children, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.7,
        stagger: 0.1,
        ease: "power2.out",
      });

      gsap.to(imageRef.current, {
        y: -8,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(badgeRef.current, {
        y: -7,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(glowRef.current, {
        scale: 1.08,
        opacity: 0.7,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="position-relative overflow-hidden bg-light py-4 py-lg-4"
      aria-labelledby="about-page-title"
    >
      <div
        ref={glowRef}
        className="position-absolute top-0 end-0 translate-middle rounded-circle bg-warning bg-opacity-10 opacity-50 d-none d-lg-block"
        aria-hidden="true"
      />

      <Container className="">

        <Row className="align-items-center">

          <Col lg="6" className="mb-3 mb-md-0">

            <div ref={contentRef}>

              <Badge
                pill
                color="light"
                className="px-3 py-2 mb-3 text-dark border border-warning-subtle"
              >
                ABOUT ALPHA EDGE IT SERVICES
              </Badge>

              <h1
                id="about-page-title"
                className="fw-bold text-dark mb-3"
              >
                Reliable IT Solutions Built Around{" "}
                <span className="text-st">
                  Your Business
                </span>
              </h1>

              <p className=" mb-3">
                Alpha Edge IT Services helps businesses manage
                their technology with dependable IT support,
                computer hardware, networking, cybersecurity,
                and practical technology solutions.
              </p>

              <div className="d-flex flex-column gap-2 mb-4">

                <div className="d-flex align-items-center gap-2 text-dark">
                  <FaCheckCircle className="text-st flex-shrink-0" />
                  <span>
                    Business-focused IT support and technology services
                  </span>
                </div>

                <div className="d-flex align-items-center gap-2 text-dark">
                  <FaCheckCircle className="text-st flex-shrink-0" />
                  <span>
                    Reliable computer hardware and infrastructure solutions
                  </span>
                </div>

                <div className="d-flex align-items-center gap-2 text-dark">
                  <FaCheckCircle className="text-st flex-shrink-0" />
                  <span>
                    Practical networking and cybersecurity support
                  </span>
                </div>

              </div>

              <div className="d-flex flex-wrap gap-3 ">

                <Button
                  color="primary"
                  className="px-4 py-3 rounded-3 border-0 shadow-sm"
                  href="/contact"
                >
                   Explore IT Services
                  <FaArrowRight
                    className="ms-2"
                    size={13}
                  />
                </Button>

              
              </div>

            </div>

          </Col>

          <Col lg="6" className="mb-3 mb-md-0">

            <div className="position-relative px-2 px-lg-4">

              <div
                className="position-absolute top-0 end-0 w-75 h-75 bg-light-subtle rounded-4 rotate-3"
              />

              <div
                ref={imageRef}
                className="position-relative overflow-hidden rounded-4 shadow-lg bg-light border"
              >

                <Image
                  src={abouthero}
                  alt="Alpha Edge IT Services technology and hardware support"
                  className="w-100 object-fit-cover"
                  loading="eager"
                />

                <div className="position-absolute bottom-0 start-0 end-0 p-4 bg-dark bg-opacity-75">

                  <div className="text-white fw-semibold fs-5">
                    Technology that works for your business
                  </div>

                  <div className="text-white-50 small mt-1">
                    IT support • Hardware • Networking • Security
                  </div>

                </div>

              </div>

              <Card
                ref={badgeRef}
                className="position-absolute border-0 shadow-lg rounded-4 start-0 gsap-move "
                style={{top:"100px"}}
              >
                <CardBody className="p-3 ">

                  <div className="d-flex align-items-center gap-3 ">

                    <div className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 gradient-bg-dark bg-opacity-10 text-st p-3">
                      <FaServer size={19} />
                    </div>

                    <div>
                      <div className="fw-bold text-dark">
                        Technology Partner
                      </div>

                      <small className="text-secondary">
                        IT support & infrastructure
                      </small>
                    </div>

                  </div>

                </CardBody>
              </Card>

              <div className="position-absolute d-none d-md-block end-0  translate-middle-y"  
                 style={{bottom:'100px'}}
              >

                <Card className="border-0 shadow-lg rounded-4 gsap-float">

                  <CardBody className="p-3">

                    <div className="d-flex align-items-center gap-3">

                      <div className="rounded-3 d-flex align-items-center justify-content-center gradient-bg-dark text-st p-3">
                        <FaShieldAlt size={17} />
                      </div>

                      <div>
                        <div className="fw-bold text-dark">
                          Secure IT
                        </div>

                        <small className="text-secondary">
                          Built for business
                        </small>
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

export default AboutHero;