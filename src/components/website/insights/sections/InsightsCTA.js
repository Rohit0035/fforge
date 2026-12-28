import Link from "next/link";
import { FaArrowRight, FaChartLine } from "react-icons/fa";

const InsightsCTA = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-5">
            <div className="container">
                <div className="bg-dark text-white rounded-4 p-4 p-lg-5">
                    <div className="row align-items-center g-4">

                        <div className="col-lg-8">
                            <div className="d-flex align-items-center gap-2 text-info mb-3">
                                <FaChartLine />
                                <span className="fw-semibold text-uppercase small">
                                    Let's Grow Together
                                </span>
                            </div>

                            <h2 className="text-white fw-bold mb-3">
                                {data.title}
                            </h2>

                            <p className="text-white mb-0">
                                {data.description}
                            </p>
                        </div>

                        <div className="col-lg-4 text-lg-end">
                            <Link
                                href={data.buttonLink || "/contact/"}
                                className="btn btn-info btn-lg text-dark fw-semibold px-4 py-3"
                            >
                                {data.buttonText || "Contact Us"}
                                <FaArrowRight className="ms-2" />
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default InsightsCTA;