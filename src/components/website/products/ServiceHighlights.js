"use client";

import {
  Container,
  Row,
  Col,
} from "reactstrap";

import {
  FiTruck,
  FiLock,
  FiRotateCcw,
} from "react-icons/fi";

const ServiceHighlights = () => {
  const items = [
    {
      icon: FiTruck,
      title: "Fast dispatch",
      text: "from our NL warehouse",
    },
    {
      icon: FiLock,
      title: "Secure payment",
      text: "Bank transfer, card, PayPal",
    },
    {
      icon: FiRotateCcw,
      title: "30-day returns",
      text: "Money-back, RMA",
    },
  ];

  return (
    <section className="pt-0 pb-4 bg-white">
      <Container>
        <Row className="g-2 g-md-3">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <Col
                xs="12"
                md="4"
                key={index}
              >
                <div className="border rounded-4 px-3 py-4 h-100 d-flex align-items-center gradient-bg-dark" data-aos="zoom-in">

                  <div className="text-white me-3 flex-shrink-0">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div>
                    <div className="fw-semibold text-white lh-sm">
                      {item.title}
                    </div>

                    <div className="small text-white mt-1 lh-sm">
                      {item.text}
                    </div>
                  </div>

                </div>
              </Col>
            );
          })}

        </Row>
      </Container>
    </section>
  );
};

export default ServiceHighlights;