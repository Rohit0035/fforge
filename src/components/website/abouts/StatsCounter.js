// StatsCounter.js

import React, { useEffect, useRef } from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import {
    FaProjectDiagram,
    FaUsers,
    FaHeadset,
    FaServer,
} from "react-icons/fa";
import gsap from "gsap";

const StatsCounter = () => {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);
    const numberRefs = useRef([]);
    const animatedRef = useRef(false);

    const stats = [
        {
            number: 50,
            suffix: "+",
            label: "Projects Delivered",
            icon: FaProjectDiagram,
        },
        {
            number: 20,
            suffix: "+",
            label: "Happy Clients",
            icon: FaUsers,
        },
        {
            number: 24,
            suffix: "/7",
            label: "Support Availability",
            icon: FaHeadset,
        },
        {
            number: 100,
            suffix: "+",
            label: "Technology Solutions",
            icon: FaServer,
        },
    ];

    const primaryGradient =
        "linear-gradient(135deg, #00152f 0%, #003b9b 38%, #0878f9 72%, #00c8ff 100%)";

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(cardsRef.current, {
                y: 35,
                opacity: 0,
            });

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting || animatedRef.current) return;

                    animatedRef.current = true;

                    gsap.to(cardsRef.current, {
                        y: 0,
                        opacity: 1,
                        duration: 0.85,
                        stagger: 0.12,
                        ease: "power3.out",
                    });

                    numberRefs.current.forEach((element, index) => {
                        const stat = stats[index];
                        const counter = { value: 0 };

                        gsap.to(counter, {
                            value: stat.number,
                            duration: 1.8,
                            delay: 0.2 + index * 0.12,
                            ease: "power2.out",
                            onUpdate: () => {
                                if (element) {
                                    element.textContent = Math.floor(
                                        counter.value
                                    );
                                }
                            },
                        });
                    });

                    observer.disconnect();
                },
                {
                    threshold: 0.25,
                }
            );

            if (sectionRef.current) {
                observer.observe(sectionRef.current);
            }

            return () => observer.disconnect();
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="position-relative overflow-hidden py-4"
            style={{
                background:
                    "linear-gradient(135deg, #05080d 0%, #0a1019 48%, #05080d 100%)",
            }}
        >
            {/* Left glow */}
            <div
                className="position-absolute rounded-circle"
                style={{
                    width: "420px",
                    height: "420px",
                    left: "-220px",
                    top: "-220px",
                    background:
                        "radial-gradient(circle, rgba(8,120,249,.16) 0%, rgba(8,120,249,0) 70%)",
                    pointerEvents: "none",
                }}
            />

            {/* Right glow */}
            <div
                className="position-absolute rounded-circle"
                style={{
                    width: "400px",
                    height: "400px",
                    right: "-220px",
                    bottom: "-220px",
                    background:
                        "radial-gradient(circle, rgba(0,200,255,.12) 0%, rgba(0,200,255,0) 70%)",
                    pointerEvents: "none",
                }}
            />

            <Container className="position-relative">
                <Row>
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <Col
                                xs={6}
                                sm={6}
                                lg={3}
                                key={stat.label}
                                className="my-2"
                            >
                                <Card
                                    ref={(element) => {
                                        cardsRef.current[index] = element;
                                    }}
                                    className="h-100 border-0 rounded-4 overflow-hidden"
                                    style={{
                                        background:
                                            "linear-gradient(145deg, #121923 0%, #0b1017 100%)",
                                        boxShadow:
                                            "0 20px 50px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.055)",
                                    }}
                                >
                                    <CardBody className="p-4 text-center position-relative">
                                        {/* Top gradient accent */}
                                        <div
                                            className="position-absolute top-0 start-50 translate-middle-x"
                                            style={{
                                                width: "55px",
                                                height: "3px",
                                                background: primaryGradient,
                                                borderRadius: "0 0 10px 10px",
                                                boxShadow:
                                                    "0 0 18px rgba(8,120,249,.45)",
                                            }}
                                        />

                                        {/* Icon */}
                                        <div
                                            className="mx-auto mb-2 d-flex align-items-center justify-content-center rounded-4"
                                            style={{
                                                width: "52px",
                                                height: "52px",
                                                background:
                                                    "linear-gradient(145deg, rgba(0,59,155,.25), rgba(0,200,255,.06))",
                                                border:
                                                    "1px solid rgba(8,120,249,.22)",
                                                color: "#00bfff",
                                                boxShadow:
                                                    "0 10px 30px rgba(0,100,255,.12)",
                                            }}
                                        >
                                            <Icon size={19} />
                                        </div>

                                        {/* Counter */}
                                        <div
                                            className="fw-bold mb-1 fs-2"
                                            style={{
                                                letterSpacing: "-1.5px",
                                                color: "#ffffff",
                                            }}
                                        >
                                            <span
                                                ref={(element) => {
                                                    numberRefs.current[index] =
                                                        element;
                                                }}
                                            >
                                                0
                                            </span>

                                            <span>{stat.suffix}</span>
                                        </div>

                                        {/* Label */}
                                        <div
                                            className="text-uppercase fw-semibold"
                                            style={{
                                                color: "#9ba6b5",
                                                fontSize: "0.68rem",
                                                letterSpacing: "1.35px",
                                            }}
                                        >
                                            {stat.label}
                                        </div>

                                        {/* Bottom accent */}
                                        <div
                                            className="position-absolute bottom-0 start-50 translate-middle-x"
                                            style={{
                                                width: "65%",
                                                height: "1px",
                                                background:
                                                    "linear-gradient(90deg, transparent, rgba(8,120,249,.35), rgba(0,200,255,.35), transparent)",
                                            }}
                                        />
                                    </CardBody>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
};

export default StatsCounter;
