import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import { FaArrowRight, FaBookOpen } from "react-icons/fa";

const ResourceHero = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-5 bg-light">
            <Container>
                <div className="mb-4">
                    {/* <Link href="/" className="text-decoration-none text-secondary">
                        Home
                    </Link> */}
                    <span className="mx-2">/</span>
                    <Link href="/resources/" className="text-decoration-none text-secondary">
                        Resources
                    </Link>
                    <span className="mx-2">/</span>
                    <span className="text-dark">{data.category}</span>
                </div>

                <Row className="align-items-center g-4">
                    <Col lg="8">
                        <span className="badge bg-white text-primary border px-3 py-2 mb-3">
                            <FaBookOpen className="me-2" />
                            {data.category}
                        </span>

                        <h1 className="display-5 fw-bold mb-3">
                            {data.title}
                        </h1>

                        <p className="lead text-secondary mb-4">
                            {data.description}
                        </p>

                        <div className="d-flex flex-wrap gap-3 text-secondary small">
                            {data.readTime && <span>{data.readTime} read</span>}
                            {data.date && <span>{data.date}</span>}
                        </div>
                    </Col>

                    <Col lg="4">
                        {data.image && (
                            <img
                                src={data.image}
                                alt={data.imageAlt || data.title}
                                className="img-fluid rounded-4 shadow-sm w-100"
                            />
                        )}
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ResourceHero;