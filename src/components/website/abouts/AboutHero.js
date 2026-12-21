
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
  FaBullseye,
  FaChartLine,
  FaLightbulb,
  FaCheckCircle,
  FaArrowRight,
  FaRocket,
  FaLaptopCode,
  FaMagnifyingGlass,
} from "react-icons/fa";

import gsap from "gsap";
import abouthero from "@/assets/images/common/abt-hero.jpg";
import Image from "next/image";

const AboutHero = () => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const headingRef = useRef(null);
  const badgeRef = useRef(null);
  const featureRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.children, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(imageRef.current, {
        x: 40,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(badgeRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.7,
        delay: 0.6,
        ease: "back.out(1.5)",
      });

      gsap.from(featureRef.current?.children, {
        y: 25,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        delay: 0.4,
        ease: "power3.out",
      });

      gsap.to(imageRef.current, {
        y: -7,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(badgeRef.current, {
        y: -8,
        duration: 2.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(glowRef.current, {
        scale: 1.1,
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
      className="position-relative overflow-hidden bg-light py-5"
      aria-labelledby="about-page-title"
    >
      {/* Background Decoration */}
      <div
        ref={glowRef}
        className="position-absolute top-0 end-0 rounded-circle bg-warning bg-opacity-10 d-none d-lg-block"
        style={{
          width: "350px",
          height: "350px",
          filter: "blur(65px)",
          pointerEvents: "none",
        }}
      />

      <Container className="position-relative">

        {/* Top Heading */}
        <Row className="mb-4 mb-lg-5">
          <Col lg="9" xl="8">
            <div ref={headingRef}>

              <Badge
                pill
                color="light"
                className="px-3 py-2 mb-3 bg-brand-gradient text-white"
              >
                <FaLightbulb className="text-white me-2" />
                ABOUT FFORGE360
              </Badge>

              <h2
                id="about-page-title"
                className="fw-bold text-dark display-6 mb-3"
              >
                We Bring Strategy, Technology & Marketing Together To
                <span className="text-st"> Engineer Growth.</span>
              </h2>

              <p className="text-secondary mb-0 lh-lg">
                An AI-powered marketing and business growth partner
                helping brands build stronger digital foundations,
                reach the right audiences and turn opportunities
                into meaningful business progress.
              </p>

            </div>
          </Col>
        </Row>

        {/* Main Editorial Layout */}
        <Row className="align-items-stretch g-4">

          {/* Left Content Panel */}
          <Col lg="7">
            <div className="h-100 d-flex flex-column justify-content-between pe-lg-3">

              <div>

                <div className="d-flex align-items-center gap-2 mb-3">
                  <span
                    className="rounded-pill bg-success"
                    style={{ width: "35px", height: "3px" }}
                  />
                  <span className="text-st fw-bold small text-uppercase">
                    What Drives Us
                  </span>
                </div>

                <h3 className="fw-bold text-dark mb-3">
                  Growth Is Not Just A Goal.
                  <span className="text-st"> It's A Process.</span>
                </h3>

                <p className="text-secondary lh-lg mb-3">
                  At FFORGE360, we believe sustainable growth comes
                  from the right combination of business strategy,
                  creative thinking and intelligent execution.
                </p>

                <p className="text-secondary lh-lg mb-4">
                  From marketing strategy and website development
                  to SEO, AI search visibility, automation and
                  demand generation, we help businesses create
                  connected digital growth experiences.
                </p>

                {/* Checklist */}
                <div className="d-flex flex-column gap-3 mb-4">

                  <div className="d-flex align-items-center gap-2">
                    <FaCheckCircle className="text-st flex-shrink-0" />
                    <span className="text-dark">
                      Business-focused marketing strategies
                    </span>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <FaCheckCircle className="text-st flex-shrink-0" />
                    <span className="text-dark">
                      Intelligent digital and AI solutions
                    </span>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <FaCheckCircle className="text-st flex-shrink-0" />
                    <span className="text-dark">
                      Performance-driven growth initiatives
                    </span>
                  </div>

                </div>

              </div>

              <div className="pt-2">
                <Button
                  color="primary"
                  href="/contact/"
                  className="px-4 py-3 rounded-3 border-0 shadow-sm"
                >
                  Let's Talk Growth
                  <FaArrowRight className="ms-2" size={13} />
                </Button>
              </div>

            </div>
          </Col>

          {/* Right Image Panel */}
          <Col lg="5">
            <div className="position-relative h-100 px-1 px-md-3">

              <div
                ref={imageRef}
                className="position-relative overflow-hidden rounded-4 shadow-lg h-100"
                style={{ minHeight: "420px" }}
              >

                <Image
                  src={abouthero}
                  alt="FFORGE360 business strategy, technology and digital marketing"
                  fill
                  priority
                  sizes="(max-width: 991px) 100vw, 58vw"
                  className="object-fit-cover"
                />

                {/* Image Overlay */}
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-end p-4 p-md-5"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(5,20,45,0.95) 0%, rgba(5,20,45,0.10) 75%)",
                  }}
                >

                  <Badge
                    color="warning"
                    className="align-self-start text-dark px-3 py-2 mb-3"
                  >
                    OUR PHILOSOPHY
                  </Badge>

                  <h3 className="text-white fw-bold display-6 mb-2">
                    Forge Growth.
                    <br />
                    Engineer Success.
                  </h3>

                  <p className="text-white-50 mb-0">
                    Strategy. Technology. Marketing. Growth.
                  </p>

                </div>

              </div>

              {/* Floating Brand Card */}
              <Card
                innerRef={badgeRef}
                className="position-absolute top-0 start-0 border-0 shadow-lg rounded-4"
                style={{
                  transform: "translate(-5%, -15%)",
                  zIndex: 2,
                }}
              >
                <CardBody className="p-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="rounded-3 gradient-bg-dark text-st p-3">
                      <FaRocket size={22} />
                    </div>

                    <div>
                      <h6 className="fw-bold text-dark mb-1">
                        Growth Starts Here
                      </h6>
                      <small className="text-secondary">
                        Think strategically. Grow intelligently.
                      </small>
                    </div>

                  </div>

                </CardBody>
              </Card>

            </div>
          </Col>

        </Row>

      </Container>
    </section>
  );
};

export default AboutHero;
