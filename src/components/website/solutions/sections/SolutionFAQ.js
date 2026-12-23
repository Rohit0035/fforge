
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

const SolutionFAQ = ({ data }) => {
    return (
        <section className="pt-5 pb-0">
            <Container className="">
                <Row className="g-4">
                    <Col lg="4" data-aos="zoom-in">
                        <span className="text-brand-gradient fw-bold small text-uppercase">
                            COMMON QUESTIONS
                        </span>
                        <h2 className="fw-bold mt-2">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-secondary">
                            Find answers to common questions about this
                            solution and how it can support your business.
                        </p>
                    </Col>

                    <Col lg="8" data-aos="zoom-in">
                        <UncontrolledAccordion stayOpen>
                            {data.map((item, index) => (
                                <AccordionItem key={item.question}>
                                    <AccordionHeader targetId={String(index + 1)}>
                                        {item.question}
                                    </AccordionHeader>
                                    <AccordionBody accordionId={String(index + 1)}>
                                        <p className="text-secondary mb-0">
                                            {item.answer}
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

export default SolutionFAQ;
