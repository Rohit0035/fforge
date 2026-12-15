import React, { useLayoutEffect, useRef } from "react";
import { Container, Row, Col } from "reactstrap";
import gsap from "gsap";
import aruba from "@/assets/images/brand/aruba.png";
import cisco from "@/assets/images/brand/cisco.png";
import dell from "@/assets/images/brand/dell.png";
import fortinet from "@/assets/images/brand/fortinet.png";
import hpe from "@/assets/images/brand/hpe.png";
import huawei from "@/assets/images/brand/huawei.png";
import juniper from "@/assets/images/brand/juniper.png";
import lenovo from "@/assets/images/brand/lenovo.png";
import paloAlto from "@/assets/images/brand/palo-alto.png";
import vmware from "@/assets/images/brand/vmware.png";
import Image from "next/image";


const vendors = [
    ["Aruba", aruba],
    ["Cisco", cisco],
    ["Dell", dell],
    ["Fortinet", fortinet],
    ["HPE", hpe],
    ["Huawei", huawei],
    ["Juniper", juniper],
    ["Lenovo", lenovo],
    ["Palo Alto", paloAlto],
    ["VMware", vmware],
];



const rows = [
    vendors.slice(0, 5),
    vendors.slice(5, 10),
];

const logoCardStyle = {
    width: "145px",
    height: "105px",
    minWidth: "145px",
    borderRadius: "22px",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    boxShadow: "0 12px 30px rgba(20,40,60,.08)",
    border: "1px solid rgba(20,40,60,.06)",
};

const VendorMarquee = ({ items, reverse = false, speed = 35 }) => {
    const trackRef = useRef(null);

    useLayoutEffect(() => {
        const track = trackRef.current;

        if (!track) return;

        const ctx = gsap.context(() => {
            const width = track.scrollWidth / 2;

            const animation = gsap.fromTo(
                track,
                {
                    x: reverse ? -width : 0,
                },
                {
                    x: reverse ? 0 : -width,
                    duration: speed,
                    ease: "none",
                    repeat: -1,
                }
            );

            return () => animation.kill();
        }, track);

        return () => ctx.revert();
    }, [reverse, speed]);

    const loopItems = [...items, ...items];

    return (
        <div
            style={{
                overflow: "hidden",
                width: "100%",
            }}
        >
            <ul
                ref={trackRef}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    width: "max-content",
                    margin: 0,
                    padding: 0,
                    listStyle: "none",
                }}
            >
                {loopItems.map(([name, logo], index) => (
                    <li
                        key={`${name}-${index}`}
                        style={{
                            listStyle: "none",
                            flexShrink: 0,
                        }}
                    >
                        <div style={logoCardStyle}>
                            <Image
                                src={logo}
                                alt={`${name} logo`}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "contain",
                                    display: "block",
                                }}
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const VendorsSection = () => {
    return (
        <section
            style={{
                overflow: "hidden",
            }}
            className="bg-light py-4"
        >
            <Container >
                <Row className="pb-1">
                    <Col md="6">
                       <div

                        >
                            <span
                                className="badge badge-primary small rounded-pill text-white py-2 px-2"
                            >
                                OUR VENDORS
                            </span>
                            <h2
                                className="mt-2"
                            >
                                Brands we{" "}
                                <span className="text-st">deal in</span>
                            </h2>
                            <p className="pt-1"
                            >
                                Sourcing across 28+ leading networking & IT vendors —
                                new, sealed and certified refurbished, all through one partner.
                            </p>
                        </div>
                    </Col>
                     <Col md="6" className="pt-4">
                      <Row>
                            {[
                                ["28+", "VENDORS"],
                                ["10K+", "ITEMS IN STOCK"],
                                ["3-5", "DAY DELIVERY"],
                            ].map(([number, label]) => (
                                <Col xs="4" key={label}>
                                    <div style={{ textAlign: "center" }} className="mb-3">
                                        <h3
                                            className="fw-bold"
                                        >
                                            {number}
                                        </h3>

                                        <span
                                            className="text-st fw-bold"
                                        >
                                            {label}
                                        </span>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
                {/* <Row>
                    <Col xs="12" md="10" lg="10" className="mx-auto text-center">
                        <div

                        >
                            <span
                                className="badge badge-primary small rounded-pill text-white py-2 px-2"
                            >
                                OUR VENDORS
                            </span>
                            <h2
                                className="mt-2"
                            >
                                Brands we{" "}
                                <span className="text-st">deal in</span>
                            </h2>
                            <p className="pt-1"
                            >
                                Sourcing across 28+ leading networking & IT vendors —
                                new, sealed and certified refurbished, all through one partner.
                            </p>
                        </div>
                    </Col>
                </Row>
                <Row
                    className="pt-3 pb-4"
                >
                    <Col xs="12" md="8" lg="8" className="mx-auto ">
                        <Row>
                            {[
                                ["28+", "VENDORS"],
                                ["10K+", "ITEMS IN STOCK"],
                                ["3-5", "DAY DELIVERY"],
                            ].map(([number, label]) => (
                                <Col xs="4" key={label}>
                                    <div style={{ textAlign: "center" }} className="mb-3">
                                        <h3
                                            className="fw-bold"
                                        >
                                            {number}
                                        </h3>

                                        <span
                                            className="text-st fw-bold"
                                        >
                                            {label}
                                        </span>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Col>

                </Row> */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                        maskImage:
                            "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
                        WebkitMaskImage:
                            "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
                    }}
                >
                    {rows.map((items, index) => (
                        <VendorMarquee
                            key={index}
                            items={items}
                            reverse={index % 2 !== 0}
                            speed={index % 2 === 0 ? 38 : 42}
                        />
                    ))}
                </div>

            </Container>
        </section>
    );
};

export default VendorsSection;
