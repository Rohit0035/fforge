import { Container, Row, Col } from "reactstrap";

const ResourceContent = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-5">
            <Container>
                <Row className="justify-content-center">
                    <Col lg="9">
                        {data.introduction && (
                            <div className="mb-5">
                                <p className="lead text-secondary">
                                    {data.introduction}
                                </p>
                            </div>
                        )}

                        {data.sections?.map((section, index) => (
                            <div className="mb-5" key={index}>
                                <h2 className="fw-bold mb-3">
                                    {section.heading}
                                </h2>

                                {section.content && (
                                    <p className="text-secondary lh-lg">
                                        {section.content}
                                    </p>
                                )}

                                {section.points?.length > 0 && (
                                    <ul className="text-secondary lh-lg">
                                        {section.points.map((point, pointIndex) => (
                                            <li key={pointIndex} className="mb-2">
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {section.subsections?.map((subsection, subIndex) => (
                                    <div className="mt-4" key={subIndex}>
                                        <h3 className="h5 fw-bold mb-2">
                                            {subsection.heading}
                                        </h3>
                                        <p className="text-secondary lh-lg">
                                            {subsection.content}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ))}

                        {data.conclusion && (
                            <div className="p-4 bg-light rounded-4">
                                <h2 className="h4 fw-bold mb-3">Conclusion</h2>
                                <p className="text-secondary mb-0 lh-lg">
                                    {data.conclusion}
                                </p>
                            </div>
                        )}
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ResourceContent;