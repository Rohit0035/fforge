"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Container, Row, Col } from "reactstrap";
import { gsap } from "gsap";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const TopHeader = () => {
  const socialRef = useRef(null);

  useEffect(() => {
    const icons = socialRef.current?.children;

    if (!icons) return;

    gsap.to(icons, {
      y: -3,
      duration: 1,
      stagger: 0.15,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="bg-dark-st py-2">
      <Container>
        <Row className="align-items-center">
          <Col
            xs="12"
            sm="6"
            className="d-none  d-sm-flex align-items-center gap-3"
          >
            <Link
              href="tel:+12312312345"
              className="text-white text-decoration-none d-flex align-items-center gap-2"
            >
              <FaPhoneAlt size={13} />
              12312312345
            </Link>

            <Link
              href="mailto:info@gmail.com"
              className="text-white text-decoration-none d-flex align-items-center gap-2"
            >
              <FaEnvelope size={14} />
              info@gmail.com
            </Link>
          </Col>

          {/* <Col
            xs="12"
            sm="6"
            className="d-flex justify-content-center justify-content-sm-end "
          >
            <div
              ref={socialRef}
              className="d-flex align-items-center gap-3"
            >
              <Link
                href="https://facebook.com/alphaedgeitservices"
                className="text-white"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF size={15} />
              </Link>

              <Link
                href="https://linkedin.com/company/alphaedgeitservices"
                className="text-white"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={15} />
              </Link>

              <Link
                href="https://twitter.com/alphaedgeit"
                className="text-white"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter size={15} />
              </Link>
            </div>
          </Col> */}
         <Col xs="12" sm="6" className="overflow-hidden">
  <div className="d-flex flex-column text-white">
    <marquee
      direction="left"
      scrollamount="4"
      behavior="scroll"
      loop="infinite"
    >
      <small className="fw-semibold">
        AI-Powered Marketing <span className="text-info mx-2">•</span>
        Digital Transformation <span className="text-info mx-2">•</span>
        Business Growth Strategy <span className="text-info mx-2">•</span>
        Technology Solutions <span className="text-info mx-2">•</span>
      </small>
    </marquee>
  </div>
</Col>
        </Row>
      </Container>
    </div>
  );
};

export default TopHeader;
