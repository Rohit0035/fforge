import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import { FaArrowRight } from "react-icons/fa";

const ResourceCTA = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-5">
            <Container>
                <div
                    className="bg-dark-st text-white rounded-4 p-4 p-lg-5"
                    data-aos="zoom-in"
                >
                    <Row className="align-items-center g-4">
                        <Col lg="8">
                            <span className="text-st fw-bold text-uppercase">
                                {data.label || "Ready to Grow?"}
                            </span>

                            <h2 className="fw-bold text-white mt-3">
                                {data.title}
                            </h2>

                            <p className="text-white mb-0">
                                {data.description}
                            </p>
                        </Col>

                        {/* <Col lg="4" className="text-lg-end">
                            <Button
                                tag={Link}
                                href={data.buttonLink || "/contact/"}
                                color="warning"
                                className="btn btn-primary"
                            >
                                {data.buttonText || "Talk to Our Team"}
                                <FaArrowRight className="ms-2" />
                            </Button>
                        </Col> */}
                    </Row>
                </div>
            </Container>
        </section>
    );
};

export default ResourceCTA;