
"use client";

import React from "react";
import {
  Container,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
} from "reactstrap";
import Link from "next/link";
import Image from "next/image";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaArrowRight,
} from "react-icons/fa6";

import LogoLight from "@/assets/images/foot-logo.jpg";
import StickyButtons from "./StickyButtons";
import logo from "@/assets/images/logo-sm.png"

const Footer = () => {
  const footerGroups = [
    {
      title: "Useful Links",
      links: [
        { label: "Digital Marketing", href: "#" },
        { label: "SEO & Performance Marketing", href: "#" },
        { label: "Web Development", href: "#" },
        { label: "AI Automation", href: "#" },
        { label: "Branding & Creative", href: "#" },
      ],
      secondTitle: "Technology",
      secondLinks: [
        { label: "AI Solutions", href: "/technology/" },
        { label: "Digital Transformation", href: "/technology/" },
        { label: "Business Automation", href: "/technology/" },
      ],
    },
    {
      title: "Helpful Resources",
      links: [
        { label: "Insights", href: "/insights/" },
        { label: "Latest Articles", href: "/insights/" },
        { label: "Case Studies", href: "/resources/" },
        { label: "Industry Trends", href: "/insights/" },
        { label: "Growth Guides", href: "/resources/" },
      ],
      secondTitle: "Solutions",
      secondLinks: [
        { label: "Business Growth", href: "/solutions/" },
        { label: "Marketing Strategy", href: "/solutions/" },
        { label: "Digital Solutions", href: "/solutions/" },
      ],
    },
    {
      title: "Industries",
      links: [
        { label: "Healthcare", href: "/industries/" },
        { label: "Education", href: "/industries/" },
        { label: "E-commerce", href: "/industries/" },
        { label: "Real Estate", href: "/industries/" },
        { label: "Professional Services", href: "/industries/" },
      ],
      secondTitle: "Locations",
      secondLinks: [
        { label: "India", href: "/locations/" },
        { label: "Global Markets", href: "/locations/" },
      ],
    },
    {
      title: "Sales & Support",
      links: [
        { label: "Contact Us", href: "/contact/" },
        { label: "Get a Quote", href: "/contact/" },
        { label: "Book a Consultation", href: "/contact/" },
        { label: "Support", href: "/contact/" },
      ],
      secondTitle: "Our Company",
      secondLinks: [
        { label: "About Us", href: "/about-us/" },
        { label: "Our Approach", href: "/about-us/" },
        { label: "Careers", href: "/contact/" },
        { label: "Resources", href: "/resources/" },
      ],
    },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, href: "#", label: "Facebook" },
    { icon: <FaInstagram />, href: "#", label: "Instagram" },
    { icon: <FaXTwitter />, href: "#", label: "X" },
    { icon: <FaLinkedinIn />, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-light text-dark pt-4">
      <Container>

        {/* TOP HEADER */}
        <Row className="align-items-center pb-3 gy-3">
          <Col md="6">
            <h3 className="fw-bold mb-0">
              How can we
              <span className="d-block text-st">help you?</span>
            </h3>
          </Col>

          <Col md="6">
            <div className="d-flex align-items-center justify-content-md-end gap-3 flex-wrap">
              <small className="fw-semibold">Stay connected</small>

              <div className="d-flex align-items-center gap-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="rounded-circle bg-white border text-dark d-flex align-items-center justify-content-center text-decoration-none"
                    style={{ width: "36px", height: "36px" }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </Col>
        </Row>

        <hr className="border-dark opacity-25 mt-1 mb-3" />

        {/* MAIN FOOTER CONTENT */}
        <Row className="pb-5 pt-5 ">

          {/* CONTACT COLUMN */}
          <Col
            lg="4"
            md="12"
            className="border-end border-secondary border-opacity-25 mb-4"
          >
            <div className="pe-lg-4">
              <Link href="/" className="d-inline-block">
              <Image
                src={logo}
                alt="FFORGE360"
                width={150}
                height={55}
                className="object-fit-contain"
              />
            </Link>

              <p className="text-dark small  mb-2">
                AI-powered marketing and business growth solutions.
                We combine strategy, technology, marketing, and
                innovation to engineer measurable business success.
              </p>

              <div className="d-flex flex-column gap-3 small">

                <a
                  href="tel:+911234567890"
                  className="text-dark text-decoration-none d-flex align-items-center gap-2"
                >
                  <FaPhone className="text-st" />
                  +91 12345 67890
                </a>

                <a
                  href="mailto:info@fforge360.com"
                  className="text-dark text-decoration-none d-flex align-items-center gap-2"
                >
                  <FaEnvelope className="text-st" />
                  info@fforge360.com
                </a>

                <div className="d-flex align-items-start gap-2">
                  <FaLocationDot className="text-st mt-1" />
                  <span className="text-dark lh-lg">
                    India
                  </span>
                </div>

              </div>
            </div>
          </Col>

          {/* FOOTER LINK COLUMNS */}
          <Col lg="8" md="12">
            <Row className="g-2">
              {footerGroups.map((group, index) => (
                <Col xs="6" md="3" key={index}>
                  <h6 className="fw-bold mb-2">
                    {group.title}
                  </h6>

                  <Nav vertical className="mb-2">
                    {group.links.map((link, linkIndex) => (
                      <NavItem key={linkIndex}>
                        <NavLink
                          tag={Link}
                          href={link.href}
                          className="p-0 text-dark small text-decoration-none"
                        >
                          {link.label}
                        </NavLink>
                      </NavItem>
                    ))}
                  </Nav>

                  <h6 className="fw-bold mb-2">
                    {group.secondTitle}
                  </h6>

                  <Nav vertical className="gap-2">
                    {group.secondLinks.map((link, linkIndex) => (
                      <NavItem key={linkIndex}>
                        <NavLink
                          tag={Link}
                          href={link.href}
                          className="p-0 text-dark small text-decoration-none"
                        >
                          {link.label}
                        </NavLink>
                      </NavItem>
                    ))}
                  </Nav>
                </Col>
              ))}
            </Row>
          </Col>

        </Row>

        {/* BOTTOM FOOTER */}
        <hr className="border-dark opacity-25 m-0" />

        <Row className="align-items-center py-3 gy-3">

          <Col md="4" className="text-center text-md-start">
             <small className="text-dark">
                © {new Date().getFullYear()} FFORGE360. All rights reserved.
              </small>

          </Col>

          <Col md="8">
            <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-end gap-2 gap-md-3">
             
              <span className="text-dark d-none d-md-inline">|</span>

              <Link
                href="/privacy-policy/"
                className="text-dark small text-decoration-none"
              >
                Privacy Policy
              </Link>

              <span className="text-dark">|</span>

              <Link
                href="/terms-and-conditions/"
                className="text-dark small text-decoration-none"
              >
                Terms & Conditions
              </Link>

              <span className="text-dark">|</span>

              <Link
                href="/contact/"
                className="text-dark small text-decoration-none"
              >
                Contact
              </Link>
            </div>
          </Col>

        </Row>

      </Container>

      <StickyButtons />
    </footer>
  );
};

export default Footer;
