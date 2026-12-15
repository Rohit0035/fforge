import React from "react";
import { FiPlus } from "react-icons/fi";

const faqs = [
  {
    question: "What IT services do you provide?",
    answer:
      "We provide end-to-end IT solutions including cloud services, managed IT support, networking, cybersecurity, infrastructure, and technology consulting.",
  },
  {
    question: "Can you manage our complete IT infrastructure?",
    answer:
      "Yes. Our managed IT services can handle your complete infrastructure, including servers, networks, endpoints, cloud environments, monitoring, security, and ongoing support.",
  },
  {
    question: "Do you provide 24/7 IT support?",
    answer:
      "Absolutely. Our support services provide proactive monitoring and responsive assistance whenever your business needs it.",
  },
  {
    question: "Can you help us migrate to the cloud?",
    answer:
      "Yes. We plan and manage secure cloud migrations while minimizing downtime and ensuring your applications, data, and infrastructure are properly optimized.",
  },
  {
    question: "How do you protect business data?",
    answer:
      "We use layered security practices including endpoint protection, network security, backups, monitoring, access controls, and proactive threat management.",
  },
  {
    question: "How quickly can we get started?",
    answer:
      "Getting started is simple. We first understand your current environment and requirements, then create a practical roadmap tailored to your business.",
  },
];

const FAQ = () => {
  return (
    <section className="py-4 bg-light">
      <div className="container ">

        {/* Header */}
        <div className="row align-items-end mb-3">
          <div className="col-lg-7">
            <span className="text-primary fw-semibold text-uppercase small">
              Frequently Asked Questions
            </span>

            <h2 className="fw-bold text-dark mt-2 mb-3">
              Everything you need to know
              <br />
              <span className="text-primary">
                about our IT solutions.
              </span>
            </h2>
          </div>

        </div>

        <div className="row" >
          {faqs.map((faq, index) => (
            <div className="col-lg-6 my-2" key={index} data-aos="zoom-in">
              <div
                className="card border-none rounded-4 shadow-sm bg-white"
                data-bs-toggle="collapse"
                data-bs-target={`#faq-${index}`}
                role="button"
              >
                <div className="card-body p-3">

                  <div className="d-flex align-items-center justify-content-between gap-4">
                    <h3 className="h5 fw-bold text-dark mb-0">
                      {faq.question}
                    </h3>

                    <span
                      className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-circle bg-light text-dark fs-5"
                      style={{
                        width: "42px",
                        height: "42px",
                      }}
                    >
                      <FiPlus />
                    </span>
                  </div>

                  <div id={`faq-${index}`} className="collapse">
                    <p className=" lh-lg mt-4 mb-0">
                      {faq.answer}
                    </p>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
       
      </div>
    </section>
  );
};

export default FAQ;