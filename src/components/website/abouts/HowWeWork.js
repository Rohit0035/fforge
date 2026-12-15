import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
  FiServer,
  FiSettings,
  FiCheckCircle,
  FiHeadphones,
} from "react-icons/fi";

import backgroundImage from "@/assets/images/abt-hero.jpg";
import sourcingImage from "@/assets/images/wc-1.jpg";
import buildImage from "@/assets/images/wc-2.jpg";
import verifyImage from "@/assets/images/wc-3.jpg";
import supportImage from "@/assets/images/wc-4.jpg";

import Image from "next/image";

const stages = [
  {
    number: "01",
    label: "SOURCING",
    title: "Sourced right",
    image: sourcingImage,
    icon: <FiServer />,
    text: "Cisco, HPE Aruba, Dell, Fortinet and more — new, sealed or professionally refurbished, matched to your spec and budget.",
    color: "rgba(13, 59, 102, 0.65)",
  },
  {
    number: "02",
    label: "BUILD",
    title: "Built in-house",
    image: buildImage,
    icon: <FiSettings />,
    text: "Racked, wired and configured against your network parameters in our own workshop.",
    color: "rgba(30, 80, 120, 0.65)",
  },
  {
    number: "03",
    label: "VERIFY",
    title: "Tested and logged",
    image: verifyImage,
    icon: <FiCheckCircle />,
    text: "Powered up, diagnostics run and serial numbers logged against the order before dispatch.",
    color: "rgba(16, 90, 80, 0.65)",
  },
  {
    number: "04",
    label: "SUPPORT",
    title: "Backed after sale",
    image: supportImage,
    icon: <FiHeadphones />,
    text: "Warranty handling, RMA turnaround and hands-on engineering support well past go-live.",
    color: "rgba(90, 55, 20, 0.65)",
  },
];
const HowWeWork = () => {
  // Works with both Vite/CRA string imports and Next.js image objects
  const imageSrc = backgroundImage?.src || backgroundImage;

  return (
    <Container fluid className="py-4 bg-light">
      <Container>
        <div className="mb-2">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">
            HOW WE WORK
          </span>

          <h2 className="fw-bold mt-2 mb-2">
            From sourcing to support, handled in-house
          </h2>

          <p className=" mb-2">
            Every order moves through the same four stages before it reaches
            your site.
          </p>
        </div>

        <Row className="g-3">
          {stages.map((stage) => (
            <Col xs="12" sm="6" lg="3" key={stage.number} data-aos="zoom-in">
              <div
                className="position-relative overflow-hidden rounded-4 shadow h-100"
                style={{ minHeight: "270px" }}
              >
                <Image
                  src={stage.image?.src || stage.image}
                  alt={`${stage.title} - ${stage.label}`}
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    zIndex: 0,
                  }}
                  width={100}
                  height={100}
                />

                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    backgroundColor: stage.color,
                    zIndex: 1,
                  }}
                />
                <div
                  className="position-relative d-flex flex-column h-100 p-4 text-white"
                  style={{ zIndex: 2 }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-5">
                    <span className="badge bg-warning text-dark rounded-pill px-3 py-2">
                      {stage.number}
                    </span>

                    <span className="fs-3">{stage.icon}</span>
                  </div>

                  <div className="mt-auto">
                    <small className="fw-bold text-warning">
                      {stage.label}
                    </small>

                    <h4 className="fw-bold mt-2 mb-2 text-white">
                      {stage.title}
                    </h4>

                    <p className="mb-0 small  text-white">
                      {stage.text}
                    </p>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
};

export default HowWeWork;
