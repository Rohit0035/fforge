import {
    FaCheckCircle,
    FaLightbulb,
} from "react-icons/fa";

const InsightsContent = ({ sections = [], conclusion }) => {
    return (
        <section className="py-5 bg-light">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-9">

                        {sections.map((section, index) => (
                            <div className="mb-5" key={index}>

                                <div className="d-flex align-items-start gap-3 mb-3">
                                    <div
                                        className="bg-primary text-white rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                        style={{
                                            width: "42px",
                                            height: "42px",
                                        }}
                                    >
                                        <span className="fw-bold">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <div>
                                        <h2 className="h3 fw-bold text-dark mb-2">
                                            {section.title}
                                        </h2>
                                    </div>
                                </div>

                                <p className="text-secondary lh-lg mb-3">
                                    {section.description}
                                </p>

                                {section.points?.length > 0 && (
                                    <div className="bg-white rounded-4 p-4 border">
                                        <div className="row g-3">
                                            {section.points.map((point, pointIndex) => (
                                                <div
                                                    className="col-md-6"
                                                    key={pointIndex}
                                                >
                                                    <div className="d-flex align-items-start gap-2">
                                                        <FaCheckCircle className="text-success mt-1 flex-shrink-0" />

                                                        <span className="text-dark">
                                                            {point}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                            </div>
                        ))}

                        {conclusion && (
                            <div className="bg-white border rounded-4 p-4 p-lg-5 mt-5">
                                <div className="d-flex align-items-center gap-2 mb-3">
                                    <FaLightbulb className="text-primary fs-4" />

                                    <span className="text-primary fw-semibold text-uppercase small">
                                        Key Takeaway
                                    </span>
                                </div>

                                <h2 className="h3 fw-bold text-dark mb-3">
                                    {conclusion.title}
                                </h2>

                                <p className="text-secondary lh-lg mb-0">
                                    {conclusion.description}
                                </p>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    );
};

export default InsightsContent;