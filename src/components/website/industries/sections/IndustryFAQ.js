import React from "react";
import {
    Container,
    Row,
    Col,
    UncontrolledAccordion,
    AccordionItem,
    AccordionHeader,
    AccordionBody,
} from "reactstrap";
import { FaQuestionCircle } from "react-icons/fa";

const IndustryFAQ = ({ data }) => {
    const faqs = data?.faqs || [];

    return (
        <section className="py-5" style={{ background: "#F3F6FA" }}>
            <Container>
                <Row className="gy-4">
                    <Col lg={6} data-aos="zoom-in">
                        <div className="pe-lg-4">
                            <div
                                className="rounded-3 d-inline-flex p-3 mb-4 bg-brand-gradient"
                            >
                                <FaQuestionCircle size={30} className="text-white"/>
                            </div>

                            <span className="small fw-bold text-uppercase d-block text-brand-gradient">
                                Frequently Asked Questions
                            </span>

                            <h2 className="fw-bold mt-2 mb-2">
                                Questions About {data?.name}
                            </h2>

                            <p className="text-secondary lh-lg">
                                Find answers to common questions about our industry-focused
                                marketing, digital strategy and business growth solutions.
                            </p>
                        </div>
                    </Col>

                    <Col lg={6} data-aos="zoom-in">
                        <UncontrolledAccordion stayOpen>
                            {faqs.map((faq, index) => (
                                <AccordionItem
                                    key={index}
                                    className="mb-3 border-0 rounded-3 overflow-hidden shadow-sm"
                                >
                                    <AccordionHeader targetId={String(index)}>
                                        <span className="fw-semibold" style={{ color: "#09234B" }}>
                                            {faq.question}
                                        </span>
                                    </AccordionHeader>

                                    <AccordionBody accordionId={String(index)}>
                                        <p className="text-secondary lh-lg mb-0">
                                            {faq.answer}
                                        </p>
                                    </AccordionBody>
                                </AccordionItem>
                            ))}
                        </UncontrolledAccordion>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default IndustryFAQ;