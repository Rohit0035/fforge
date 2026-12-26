import Link from "next/link";
import Image from "next/image";

import {
    Row,
    Col,
    Card,
    CardBody,
    Button,
} from "reactstrap";

import { FaArrowRight, FaRegClock } from "react-icons/fa";

import { resourcesData } from "@/data/resourcesData";

const ResourcesListing = () => {
    return (
        <Row className="g-4">
            {resourcesData.map((resource) => (
                <Col lg="4" md="6" key={resource.slug}>
                    <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                        <div className="position-relative overflow-hidden">
                            <Image
                                src={resource.image}
                                alt={resource.title}
                                width={600}
                                height={380}
                                className="w-100 object-fit-cover"
                            />
                        </div>

                        <CardBody className="p-4 d-flex flex-column">

                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <span className="badge bg-light text-st">
                                    {resource.category}
                                </span>

                                <small className="text-secondary">
                                    {resource.type}
                                </small>
                            </div>

                            <h3 className="h5 fw-bold mb-3">
                                {resource.title}
                            </h3>

                            <p className="text-secondary mb-3">
                                {resource.description}
                            </p>

                            <div className="d-flex align-items-center text-secondary small mb-4">
                                <FaRegClock className="me-2" />
                                {resource.readTime}
                                <span className="mx-2">·</span>
                                {resource.date}
                            </div>

                            <div className="mt-auto">
                                <Link
                                    href={`/resources/${resource.slug}/`}
                                    className="p-0 text-decoration-none fw-bold text-dark"
                                >
                                    Read More
                                    <FaArrowRight className="ms-2 text-st" />
                                </Link>
                            </div>

                        </CardBody>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default ResourcesListing;