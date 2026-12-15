"use client";

import React from "react";
import { Container } from "reactstrap";

const AdBannerOne = ({
  image,
  alt = "Advertisement",
  href = "#",
}) => {
  return (
    <section className="py-4 " data-aos="zoom-in">
      <Container>
        <a
          href={href}
          className="d-block text-decoration-none"
        >
          <img
            src={image}
            alt={alt}
            className="img-fluid w-100 rounded-4 d-block"
          />
        </a>
      </Container>
    </section>
  );
};

export default AdBannerOne;
