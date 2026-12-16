
import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
} from "reactstrap";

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

import "swiper/css";
import "swiper/css/navigation";

const ServicesSection = () => {

    const services = [
        {
            id: "01",
            title: "Marketing Strategy & Go-to-Market",
            description:
                "Build winning marketing strategies and launch plans that connect your brand with the right audience.",
            icon: <FaBullseye />,
            path: "/services/marketing-strategy-go-to-market/",
            color: "#0876c9",
        },
        {
            id: "02",
            title: "Website Development & Digital Experience",
            description:
                "Create high-performing websites and engaging digital experiences designed to convert visitors into customers.",
            icon: <FaLaptopCode />,
            path: "/services/website-development-digital-experience/",
            color: "#0876C9",
        },
        {
            id: "03",
            title: "Search Engine Optimization (SEO)",
            description:
                "Improve search rankings, attract qualified organic traffic, and build sustainable online visibility.",
            icon: <FaSearch />,
            path: "/services/search-engine-optimization/",
            color: "#0876c9",
        },
        {
            id: "04",
            title: "AI Search Visibility & GEO",
            description:
                "Position your brand across AI-powered search experiences and generative engine results.",
            icon: <FaRobot />,
            path: "/services/ai-search-visibility-geo/",
            color: "#0876C9",
        },
        {
            id: "05",
            title: "Marketing Automation & MarTech",
            description:
                "Streamline marketing workflows with smart automation, integrated tools, and data-driven technology.",
            icon: <FaCogs />,
            path: "/services/marketing-automation-martech/",
            color: "#0876c9",
        },
        {
            id: "06",
            title: "Account-Based Marketing & Sales Intelligence",
            description:
                "Reach high-value accounts with targeted campaigns, actionable insights, and aligned sales strategies.",
            icon: <FaUsers />,
            path: "/services/account-based-marketing-sales-intelligence/",
            color: "#0876C9",
        },
        {
            id: "07",
            title: "Digital & Performance Marketing",
            description:
                "Drive measurable results through strategic digital campaigns, paid media, and performance optimization.",
            icon: <FaChartLine />,
            path: "/services/digital-performance-marketing/",
            color: "#0876c9",
        },
        {
            id: "08",
            title: "Demand Generation & Revenue Growth",
            description:
                "Generate quality leads, accelerate sales pipelines, and turn marketing efforts into revenue growth.",
            icon: <FaHandshake />,
            path: "/services/demand-generation-revenue-growth/",
            color: "#0876C9",
        },
        {
            id: "09",
            title: "Ecommerce & Digital Commerce Growth",
            description:
                "Scale online stores with better shopping experiences, conversion strategies, and digital commerce solutions.",
            icon: <FaShoppingCart />,
            path: "/services/ecommerce-digital-commerce-growth/",
            color: "#0876c9",
        },
        {
            id: "10",
            title: "Product & Service Marketing",
            description:
                "Build compelling product positioning and messaging that communicates value and inspires customer action.",
            icon: <FaBoxOpen />,
            path: "/services/product-service-marketing/",
            color: "#0876C9",
        },
        {
            id: "11",
            title: "Business Growth & Expansion Consulting",
            description:
                "Identify new opportunities, strengthen business strategy, and build a roadmap for sustainable expansion.",
            icon: <FaBuilding />,
            path: "/services/business-growth-expansion-consulting/",
            color: "#0876c9",
        },
    ];

    return (
        <section className="py-5 bg-light">
            <Container className="py-lg-4">

                {/* Section Heading */}
                <Row className="align-items-end mb-4 mb-lg-5">
                    <Col lg="8">

                        <span
                            className="d-inline-block fw-bold text-uppercase mb-3"
                            style={{
                                color: "#0876c9",
                                letterSpacing: "2px",
                            }}
                        >
                            What We Do
                        </span>

                        <h2
                            className="display-5 fw-bold mb-3"
                            style={{ color: "#09234B" }}
                        >
                            Solutions That{" "}
                            <span style={{ color: "#0876C9" }}>
                                Forge Growth
                            </span>
                        </h2>

                        <p className="text-secondary mb-0 fs-6">
                            From strategy and technology to marketing and expansion,
                            we bring everything together to engineer measurable
                            business success.
                        </p>

                    </Col>

                    <Col
                        lg="4"
                        className="text-lg-end mt-3 mt-lg-0"
                    >
                        <Button
                            href="/services/"
                            className="rounded-pill px-4 py-2 fw-semibold border-0"
                            style={{
                                backgroundColor: "#09234B",
                                color: "#FFFFFF",
                            }}
                        >
                            Explore All Services
                            <FaArrowRight className="ms-2" />
                        </Button>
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
                    className="pb-5"
                >

                    {services.map((service) => (
                        <SwiperSlide
                            key={service.id}
                            className="h-auto"
                        >
                            <Card className="h-100 border-0 rounded-4 shadow-sm overflow-hidden">

                                <CardBody className="p-4 d-flex flex-column">

                                    {/* Icon & Number */}
                                    <div className="d-flex justify-content-between align-items-center mb-4">

                                        <div
                                            className="rounded-3 d-flex align-items-center justify-content-center"
                                            style={{
                                                width: "55px",
                                                height: "55px",
                                                backgroundColor: `${service.color}15`,
                                                color: service.color,
                                                fontSize: "23px",
                                            }}
                                        >
                                            {service.icon}
                                        </div>

                                        <span
                                            className="fw-bold"
                                            style={{
                                                fontSize: "30px",
                                                color: "#E9EDF2",
                                            }}
                                        >
                                            {service.id}
                                        </span>

                                    </div>

                                    {/* Service Title */}
                                    <h4
                                        className="fw-bold mb-3"
                                        style={{
                                            color: "#09234B",
                                            minHeight: "58px",
                                            fontSize: "19px",
                                        }}
                                    >
                                        {service.title}
                                    </h4>

                                    {/* Description */}
                                    <p
                                        className="text-secondary mb-4"
                                        style={{
                                            lineHeight: "1.7",
                                            minHeight: "82px",
                                        }}
                                    >
                                        {service.description}
                                    </p>

                                    {/* Know More */}
                                    <div className="mt-auto">
                                        <Button
                                            href={service.path}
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
                    ))}

                </Swiper>

            </Container>
        </section>
    );
};

export default ServicesSection;
