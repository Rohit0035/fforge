const InsightsOverview = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-5 bg-white">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-9">

                        <span className="text-primary fw-semibold text-uppercase small">
                            Overview
                        </span>

                        <h2 className="display-6 fw-bold text-dark mt-2 mb-4">
                            {data.title}
                        </h2>

                        <p className="fs-5 text-secondary lh-lg mb-0">
                            {data.description}
                        </p>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default InsightsOverview;