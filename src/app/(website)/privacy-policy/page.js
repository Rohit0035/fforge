"use client";

import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
  FiShield,
  FiLock,
  FiUser,
  FiDatabase,
  FiMail,
  FiGlobe,
  FiFileText,
  FiCheckCircle,
  FiArrowRight,
  FiClock,
  FiShoppingCart,
  FiTruck,
  FiCreditCard,
  FiAlertCircle,
} from "react-icons/fi";

const sections = [
  {
    number: "01",
    title: "Introduction to Our Privacy Policy",
    icon: <FiFileText />,
    content: (
      <>
        <p>
          Alpha Edge Services respects your privacy and is committed to handling
          personal information responsibly. This Privacy Policy explains how
          information may be collected, used, stored, and shared when you visit
          our website, contact us, request a quotation, or use our services.
        </p>
        <p>
          By using our website or contacting our team, you acknowledge this
          policy. Where consent is required by law, we will request it
          separately.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "Information We May Collect",
    icon: <FiDatabase />,
    content: (
      <>
        <p>Depending on how you interact with us, we may collect the following types of information:</p>
        <ul>
          <li>Contact details, such as your name, email address, telephone number, and business address.</li>
          <li>Business and enquiry details, including company name, product requirements, and quotation requests.</li>
          <li>Order and transaction information needed to process purchases, payments, delivery, and support.</li>
          <li>Technical information, such as IP address, browser type, device information, and website usage data.</li>
          <li>Information you choose to include in messages, forms, or customer support requests.</li>
        </ul>
        <p>Please do not send sensitive personal information unless it is necessary and we have requested it through an appropriate channel.</p>
      </>
    ),
  },
  {
    number: "03",
    title: "How We Collect Information",
    icon: <FiGlobe />,
    content: (
      <>
        <p>We may receive information directly from you when you submit a contact form, email our team, request a quotation, place an order, or ask for technical support.</p>
        <p>Some technical data may be collected automatically through website logs, cookies, or similar technologies, subject to your browser settings and applicable consent requirements.</p>
        <p>We may also receive relevant business or delivery information from suppliers, service providers, or business partners when needed to fulfil a request or order lawfully.</p>
      </>
    ),
  },
  {
    number: "04",
    title: "How We Use Your Information",
    icon: <FiCheckCircle />,
    content: (
      <>
        <p>We may use information for legitimate business purposes, including:</p>
        <ul>
          <li>Responding to enquiries and providing product information or quotations.</li>
          <li>Processing orders, payments, deliveries, returns, and warranty requests.</li>
          <li>Providing customer service, technical assistance, and relevant updates.</li>
          <li>Maintaining website security, preventing misuse, and troubleshooting technical issues.</li>
          <li>Improving our website, products, services, and customer experience.</li>
          <li>Meeting legal, regulatory, accounting, and contractual obligations.</li>
        </ul>
        <p>We will use personal information only where we have an appropriate legal basis and for purposes consistent with applicable law.</p>
      </>
    ),
  },
  {
    number: "05",
    title: "Cookies and Website Technologies",
    icon: <FiLock />,
    content: (
      <>
        <p>Our website may use cookies and similar technologies to support essential functionality, understand website performance, and improve the browsing experience.</p>
        <ul>
          <li>Essential technologies may be used to make core website features work.</li>
          <li>Analytics or preference cookies may help us understand how visitors use the website.</li>
          <li>Where required, non-essential cookies will be used only with the appropriate consent.</li>
        </ul>
        <p>You can manage cookies through your browser settings. Disabling certain cookies may affect how some website features operate.</p>
      </>
    ),
  },
  {
    number: "06",
    title: "Sharing Information with Third Parties",
    icon: <FiUser />,
    content: (
      <>
        <p>We do not sell personal information as a standalone product. We may share relevant information with trusted third parties where necessary to operate our business, fulfil your request, or comply with the law.</p>
        <ul>
          <li>Suppliers and manufacturers for product availability, warranty, or fulfilment.</li>
          <li>Payment, delivery, hosting, IT support, and other service providers.</li>
          <li>Professional advisers, regulators, law enforcement, or public authorities where legally required.</li>
          <li>Business successors or relevant parties in connection with a lawful business reorganisation or transfer.</li>
        </ul>
        <p>Where appropriate, we take reasonable steps to require service providers to protect information and use it only for authorised purposes.</p>
      </>
    ),
  },
  {
    number: "07",
    title: "Data Security",
    icon: <FiShield />,
    content: (
      <>
        <p>We use reasonable technical and organisational measures designed to protect personal information against unauthorised access, loss, misuse, alteration, or disclosure.</p>
        <p>No website, email transmission, or electronic storage system can be guaranteed completely secure. Please take care when sending information online and contact us if you suspect that information sent to us has been misused.</p>
      </>
    ),
  },
  {
    number: "08",
    title: "Data Retention",
    icon: <FiClock />,
    content: (
      <>
        <p>We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including handling enquiries, fulfilling orders, providing support, maintaining records, resolving disputes, and meeting legal obligations.</p>
        <p>Retention periods may vary depending on the type of information, the nature of the relationship, and applicable legal or accounting requirements. When information is no longer needed, we will take reasonable steps to delete it or securely dispose of it.</p>
      </>
    ),
  },
  {
    number: "09",
    title: "Your Privacy Rights",
    icon: <FiFileText />,
    content: (
      <>
        <p>Depending on the laws that apply to you, you may have rights to request access to your personal information, correct inaccurate information, request deletion, object to or restrict certain processing, or withdraw consent where processing is based on consent.</p>
        <p>To make a privacy-related request, contact us using the details below. We may need to verify your identity before responding. Some requests may be subject to legal exceptions or record-retention obligations.</p>
      </>
    ),
  },
  {
    number: "10",
    title: "Third-Party Websites and Services",
    icon: <FiGlobe />,
    content: (
      <>
        <p>Our website may contain links to third-party websites, manufacturers, or service providers. Those parties may operate under their own privacy policies and terms.</p>
        <p>We do not control the privacy practices of external websites. Please review their policies before sharing personal information with them.</p>
      </>
    ),
  },
  {
    number: "11",
    title: "Children's Privacy",
    icon: <FiUser />,
    content: (
      <>
        <p>Our website and services are intended for business and general audiences and are not designed to knowingly collect personal information from children where such collection would be unlawful.</p>
        <p>If you believe a child has provided personal information to us inappropriately, please contact us so we can review the matter and take appropriate action.</p>
      </>
    ),
  },
  {
    number: "12",
    title: "International Data Transfers",
    icon: <FiDatabase />,
    content: (
      <>
        <p>Some service providers or suppliers may process information in countries other than the country where you are located. Where international transfers occur, we will take steps required by applicable data protection law to protect the information.</p>
        <p>Please contact us if you need further information about relevant safeguards for a particular processing activity.</p>
      </>
    ),
  },
  {
    number: "13",
    title: "Updates to This Privacy Policy",
    icon: <FiClock />,
    content: (
      <>
        <p>We may update this Privacy Policy from time to time to reflect changes in our business, website, service providers, or legal requirements.</p>
        <p>The latest version will be published on this page with an updated date. We encourage you to review this page periodically.</p>
      </>
    ),
  },
  {
    number: "14",
    title: "Contact Us",
    icon: <FiMail />,
    content: (
      <>
        <p>If you have questions about this Privacy Policy, want to make a privacy request, or need information about how we handle personal information, please contact Alpha Edge Services.</p>
        <ul>
          <li>Email: info@gmail.com</li>
        </ul>
        <p>Please provide enough detail for us to understand your request. We may contact you if additional information is needed to verify your identity or respond appropriately.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-5 text-white gradient-bg-dark">
        <Container>
          <div className="mb-3">
            <span className="badge rounded-pill bg-warning text-st px-3 py-2">
              <FiShield className="me-2" />
              YOUR PRIVACY. OUR RESPONSIBILITY.
            </span>
          </div>

          <h1 className="fw-bold mb-3 text-white">
            Privacy <span className="text-st">Policy</span>
          </h1>

          <p className="text-white mb-3 col-lg-8">
            Learn how Alpha Edge Services collects, uses, protects, and manages
            personal information when you visit our website or contact our team.
          </p>

          <div className="small">
            <FiClock className="me-2" />
            Last updated: 27 October 2026
          </div>
        </Container>
      </section>

      {/* Main content */}
      <section className="py-4">
        <Container>
          <Row className="g-4">
            {/* Sidebar */}
            <Col lg="4">
              <div
                className="bg-white border rounded-4 shadow-sm p-4 sticky-top"
                style={{ top: "100px" }}
              >
                

                <h4 className="fw-bold text-dark">
                  Your privacy matters to us.
                </h4>

                <p className="text-dark small">
                  Our terms explain the responsibilities, processes,
                  and conditions that apply when you interact with
                  our business.
                </p>

                <hr />

                <h6 className="fw-bold text-uppercase mb-3">
                  Privacy policy contents
                </h6>

                <div className="d-flex flex-column gap-3">
                  {sections.map((section) => (
                    <a
                      key={section.number}
                      href={`#section-${section.number}`}
                      className="text-decoration-none text-dark d-flex align-items-center gap-2 small"
                    >
                      <span className="text-primary fw-bold">
                        {section.number}
                      </span>

                      <span>{section.title}</span>

                      <FiArrowRight className="ms-auto text-primary flex-shrink-0" />
                    </a>
                  ))}
                </div>

                <div className="bg-light border rounded-3 p-3 mt-4">
                  <FiMail className="text-primary fs-4 mb-2" />

                  <h6 className="fw-bold">
                    Have a question?
                  </h6>

                  <p className="small text-dark mb-2">
                    Contact our team if you need clarification about
                    an order, quotation, or these terms.
                  </p>

                  <a
                    href="mailto:info@gmail.com"
                    className="text-primary fw-bold small text-decoration-none"
                  >
                    Contact Us <FiArrowRight />
                  </a>
                </div>
              </div>
            </Col>

            {/* Privacy policy sections */}
            <Col lg="8">
              <div className="bg-white border rounded-4 shadow-sm p-4 mb-4">
                <div className="d-flex gap-3 align-items-start">

                  <div>
                    <h5 className="fw-bold">
                      Our commitment to responsible data handling
                    </h5>

                    <p className="text-dark mb-0">
                      These terms explain the conditions applicable
                      to our website, products, and services. Please
                      read them carefully before placing an order
                      or using our services.
                    </p>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-4">
                {sections.map((section) => (
                  <article
                    key={section.number}
                    id={`section-${section.number}`}
                    className="bg-white border rounded-4 shadow-sm p-4"
                  >
                    <div className="d-flex gap-3 align-items-center border-bottom pb-3 mb-3">
                  
                      <div>
                        <h3 className="h5 fw-bold mb-0 mt-1">
                          {section.title}
                        </h3>
                      </div>
                    </div>

                    <div className="text-dark small lh-lg">
                      {section.content}
                    </div>
                  </article>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}