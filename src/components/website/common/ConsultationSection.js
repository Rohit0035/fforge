import React from "react";
import { Container, Row, Col, Button } from "reactstrap";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

const ConsultationSection = () => {
  return (
    <section className="gradient-bg-dark  text-white py-4 border-bottom border-dark">
      <Container>
        <Row className="align-items-center">
          <Col md="7" data-aos="zoom-in">
            <h2 className="fw-bold mb-2 text-white">
              Ready to give your business the edge?
            </h2>
            <p className="text-white mb-0">
              Talk to our team about a free, no-obligation IT consultation.
            </p>
          </Col>
          <Col
            md="5"
            className="d-flex justify-content-md-end justify-content-start gap-2 mt-3 mt-md-0"
            data-aos="zoom-in"
          >
            <Button
              color="secondary"
              className="px-4 py-3 fw-bold d-flex align-items-center gap-2"
            >
              Get a Free Consultation
              <FaArrowRight />
            </Button>

            <Link
               style={{backgroundColor:"#999"}}
               href="https://api.whatsapp.com/send/?phone=12312312345&text&type=phone_number&app_absent=0"
              className=" d-flex align-items-center justify-content-center bg-success text-white fw-bold rounded-3 px-3"
            >
              <FaWhatsapp size={30} />
            </Link>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ConsultationSection;
