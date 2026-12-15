import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

const contactData = [
  {
    icon: <FiPhone />,
    title: "Call Us",
    text: "Speak directly with our team.",
    value: "+44 7475 546 673",
  },
  {
    icon: <FiMail />,
    title: "Email Us",
    text: "Send us your project details.",
    value: "info@gmail.com",
  },
  {
    icon: <FiMapPin />,
    title: "UK Based Company",
    text: "",
    value: "Office 20681, 182-184 High Street North, London, England, E6 2JA",
  },
];

const ContactCards = () => {
  return (
    <section className="bg-light py-4">
      <Container>
        <Row className="">

          {contactData.map((item, index) => (
            <Col md={6} lg={4} key={index} data-aos="zoom-in" className="mb-3">
              <div className="bg-white border rounded-4 p-3 h-100 shadow-sm">

                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div className="gradient-bg text-white rounded-3 p-3">
                    {React.cloneElement(item.icon, {
                      size: 24,
                    })}
                  </div>

                  <FiArrowUpRight size={22} />
                </div>

                <h4 className="fw-bold mb-1">
                  {item.title}
                </h4>

                <p className="text-secondary mb-1">
                  {item.text}
                </p>

                <div className="fw-semibold">
                  {item.value}
                </div>

              </div>
            </Col>
          ))}

        </Row>
      </Container>
    </section>
  );
};

export default ContactCards;