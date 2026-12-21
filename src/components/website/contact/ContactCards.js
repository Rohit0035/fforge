
import React from "react";
import Link from "next/link";
import { Container, Row, Col } from "react-bootstrap";
import {
    FiPhoneCall,
    FiMail,
    FiGlobe,
    FiArrowUpRight,
    FiTarget,
    FiTrendingUp,
} from "react-icons/fi";

const contactData = [
    {
        icon: <FiTarget />,
        number: "01",
        title: "Business Consultation",
        text: "Have a business challenge or growth opportunity? Let's discuss the right strategy for your business.",
        value: "Discuss Your Goals",
        link: "#contactus",
    },
    {
        icon: <FiMail />,
        number: "02",
        title: "Project Enquiries",
        text: "Tell us about your marketing, technology or digital transformation requirements.",
        value: "Send Your Enquiry",
        link: "#contactus",
    },
    {
        icon: <FiGlobe />,
        number: "03",
        title: "Global Business Support",
        text: "We help ambitious businesses strengthen their digital presence and explore new growth opportunities.",
        value: "Explore Our Solutions",
        link: "/services/",
    },
];

const ContactCards = () => {
    return (
        <section className="bg-light pt-5 pb-0">
            <Container>
                <div className="text-center mb-5" data-aos="zoom-in">
                    <span className="badge rounded-pill px-3 py-2 mb-3 text-white bg-brand-gradient">
                        CONNECT WITH FFORGE360
                    </span>

                    <h2 className="fw-bold mb-3">
                        Let's Find the Right Way
                        <br />
                        <span className="text-st">
                            to Grow Your Business.
                        </span>
                    </h2>

                    <p className="text-secondary mx-auto mb-0" style={{ maxWidth: "650px" }}>
                        Whether you need strategic guidance, marketing expertise
                        or technology solutions, our team is ready to help you
                        move forward.
                    </p>
                </div>

                <Row className="g-4">
                    {contactData.map((item, index) => (
                        <Col md={6} lg={4} key={index} data-aos="zoom-in">
                            <div className="bg-white border rounded-4 p-4 h-100 shadow-sm position-relative">

                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <div
                                        className="rounded-4 p-3 text-white shadow-sm bg-brand-gradient"
                                    >
                                        {React.cloneElement(item.icon, { size: 27 })}
                                    </div>

                                    <span
                                        className="fw-bold text-st"
                                       
                                    >
                                        {item.number}
                                    </span>
                                </div>

                                <h4 className="fw-bold mb-3">
                                    {item.title}
                                </h4>

                                <p className="text-secondary ">
                                    {item.text}
                                </p>

                               

                            </div>
                        </Col>
                    ))}
                </Row>

            
            </Container>
        </section>
    );
};

export default ContactCards;
