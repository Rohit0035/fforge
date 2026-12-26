import Link from "next/link";

import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import {
    FaArrowRight,
    FaBullseye,
    FaLaptopCode,
    FaSearch,
    FaRobot,
    FaUsers,
    FaChartLine,
    FaHandshake,
    FaShoppingCart,
    FaBoxOpen,
    FaBuilding,
    FaCogs,
} from "react-icons/fa";

import { servicesData } from "@/data/servicesData";

import "swiper/css";
import "swiper/css/navigation";

const defaultIcons = [
    <FaBullseye size={22} />,
    <FaLaptopCode size={22}/>,
    <FaSearch size={22} />,
    <FaRobot size={22}/>,
    <FaCogs size={22} />,
    <FaUsers size={22} />,
    <FaChartLine  size={22}/>,
    <FaHandshake size={22} />,
    <FaShoppingCart size={22} />,
    <FaBoxOpen size={22} />,
    <FaBuilding size={22} />,
];

const ServicesSection = () => {
    return (
        <section className="py-5 bg-light">
            <Container>

                {/* Section Heading */}
                <Row className="align-items-end mb-3">
                    <Col lg="8" className="mx-auto text-center">

                        <div className="d-inline-flex align-items-center gap-2 bg-white rounded-pill px-3 py-1 mb-2">
                            <span className="text-warning">✦</span>

                            <small className="fw-bold text-uppercase text-brand-gradient">
                                What We Do
                            </small>
                        </div>

                        <h2 className="fw-bold mb-2">
                            Solutions That
                            <span className="text-st ms-2">
                                Forge Growth
                            </span>
                        </h2>

                        <p className="text-secondary mb-0">
                            From strategy and technology to marketing and expansion,
                            we bring everything together to engineer measurable
                            business success.
                        </p>

                    </Col>
                </Row>

                {/* Services Slider */}
                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={true}
                    speed={600}
                    spaceBetween={20}
                    grabCursor={true}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 15,
                        },
                        576: {
                            slidesPerView: 2,
                            spaceBetween: 18,
                        },
                        992: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                        1200: {
                            slidesPerView: 4,
                            spaceBetween: 24,
                        },
                    }}
                    className="mt-4"
                >

                    {servicesData.map((service, index) => {
                        const icon = defaultIcons[index % defaultIcons.length];

                        return (
                            <SwiperSlide
                                key={service.slug}
                                className="h-auto"
                            >
                                <Card className="h-100 border-0 rounded-4 shadow-sm overflow-hidden">

                                    <CardBody className="p-4 d-flex flex-column">

                                        {/* Icon & Number */}
                                        <div className="d-flex justify-content-between align-items-center mb-4">

                                            <div
                                                className="rounded-3 bg-brand-gradient text-white d-flex align-items-center justify-content-center"
                                                style={{
                                                    width: "55px",
                                                    height: "55px",
                                                  
                                                }}
                                            >
                                                {icon}
                                            </div>

                                            <span
                                                className="fw-bold"
                                                style={{
                                                    fontSize: "30px",
                                                    color: "#E9EDF2",
                                                }}
                                            >
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                        </div>

                                        {/* Service Title */}
                                        <h5
                                            className="fw-bold mb-3"
                                        >
                                            {service.name}
                                        </h5>

                                        {/* Description */}
                                        <p
                                            className="text-secondary mb-2 small"
                                        >
                                            {service.hero.description}
                                        </p>

                                        {/* Know More */}
                                        <div className="mt-auto">
                                            <Button
                                                tag={Link}
                                                href={`/services/${service.slug}/`}
                                                color="link"
                                                className="p-0 text-decoration-none fw-bold"
                                                style={{ color: "#09234B" }}
                                            >
                                                Know More

                                                <FaArrowRight
                                                    className="ms-2"
                                                    style={{ color: "#0876c9" }}
                                                />
                                            </Button>
                                        </div>

                                    </CardBody>
                                </Card>
                            </SwiperSlide>
                        );
                    })}

                </Swiper>

            </Container>
        </section>
    );
};

export default ServicesSection;