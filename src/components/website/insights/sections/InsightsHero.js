import Link from "next/link";
import Image from "next/image";
import { FaAngleRight, FaRegClock } from "react-icons/fa";

const InsightsHero = ({ data }) => {
    const hero = data.hero || {};

    return (
        <section className="bg-light py-5">
            <div className="container">
                <div className="row align-items-center g-4">

                    <div className="col-lg-7">

                        <div className="d-flex align-items-center flex-wrap gap-2 mb-4 small">
                            <Link
                                href="/"
                                className="text-decoration-none text-secondary"
                            >
                                Home
                            </Link>

                            <FaAngleRight className="text-secondary" />

                            <Link
                                href="/insights/"
                                className="text-decoration-none text-secondary"
                            >
                                Insights
                            </Link>

                            <FaAngleRight className="text-secondary" />

                            <span className="text-dark fw-semibold">
                                {data.category}
                            </span>
                        </div>

                        <span className="badge bg-info-subtle text-primary mb-3 px-3 py-2">
                            {hero.label || "INSIGHTS"}
                        </span>

                        <h1 className="display-5 fw-bold text-dark mb-3">
                            {hero.title || data.title}
                        </h1>

                        <p className="fs-5 text-secondary mb-4">
                            {hero.description || data.description}
                        </p>

                        <div className="d-flex flex-wrap align-items-center gap-3 text-secondary small">
                            <span>{data.category}</span>

                            {data.readTime && (
                                <span className="d-flex align-items-center gap-2">
                                    <FaRegClock />
                                    {data.readTime}
                                </span>
                            )}

                            {data.date && <span>{data.date}</span>}
                        </div>
                    </div>

                    <div className="col-lg-5">
                        {data.image && (
                            <div className="position-relative overflow-hidden rounded-4 shadow-sm">
                                <Image
                                    src={data.image}
                                    alt={data.title}
                                    width={700}
                                    height={480}
                                    className="img-fluid w-100"
                                    priority
                                />
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default InsightsHero;