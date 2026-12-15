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
    title: "Introduction and Acceptance",
    icon: <FiFileText />,
    content: (
      <>
        <p>
          Welcome to Alpha Edge Services. These Terms and Conditions govern
          your access to and use of our website, products, and services,
          including IT hardware, networking equipment, and related solutions.
        </p>
        <p>
          By accessing our website, submitting an enquiry, requesting a
          quotation, or placing an order, you agree to these Terms and
          Conditions. If you do not agree, please discontinue use of our
          website and services.
        </p>
        <p>
          These terms should be read alongside any applicable quotation,
          order confirmation, service agreement, or other terms agreed
          between you and Alpha Edge Services.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "Our Products and Services",
    icon: <FiDatabase />,
    content: (
      <>
        <p>
          Alpha Edge Services provides IT hardware, networking equipment,
          infrastructure solutions, and related products and services.
        </p>
        <ul>
          <li>
            Product descriptions, specifications, images, and availability
            are provided for general information and may change.
          </li>
          <li>
            We aim to ensure that product information is accurate, but
            errors or omissions may occasionally occur.
          </li>
          <li>
            Product recommendations depend on the information and
            requirements supplied by the customer.
          </li>
          <li>
            Installation, configuration, maintenance, or technical support
            is included only where expressly agreed.
          </li>
          <li>
            Third-party products may also be subject to the relevant
            manufacturer's terms and warranty conditions.
          </li>
        </ul>
        <p>
          We reserve the right to update, discontinue, or modify products
          and services, subject to applicable law and any existing
          contractual commitments.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Enquiries and Quotations",
    icon: <FiMail />,
    content: (
      <>
        <p>
          Customers may contact us to request product information,
          technical recommendations, or quotations for IT hardware and
          networking solutions.
        </p>
        <ul>
          <li>
            Quotations are based on the specifications, quantities, and
            requirements provided at the time of enquiry.
          </li>
          <li>
            Unless otherwise stated, a quotation is an invitation to
            place an order and does not itself guarantee product
            availability.
          </li>
          <li>
            Quotation validity, pricing, delivery estimates, and payment
            terms will be stated in the relevant quotation where applicable.
          </li>
          <li>
            Changes to specifications, quantities, or delivery requirements
            may affect the quoted price and timeline.
          </li>
          <li>
            An order becomes binding when accepted by us in accordance
            with the applicable order terms.
          </li>
        </ul>
      </>
    ),
  },
  {
    number: "04",
    title: "Orders and Payment",
    icon: <FiCreditCard />,
    content: (
      <>
        <p>
          All orders are subject to acceptance by Alpha Edge Services and
          the terms confirmed in the applicable quotation or order
          confirmation.
        </p>
        <ul>
          <li>
            Customers must provide accurate billing, delivery, and contact
            information when placing an order.
          </li>
          <li>
            Prices, applicable taxes, payment methods, and payment deadlines
            will be communicated during the ordering process.
          </li>
          <li>
            Any deposit, advance payment, or credit arrangement must be
            agreed in writing.
          </li>
          <li>
            We may request clarification or additional information before
            processing an order.
          </li>
          <li>
            Any cancellation, refund, or order amendment will be handled
            in accordance with the agreed order terms and applicable law.
          </li>
        </ul>
        <p>
          Nothing in these terms excludes or limits any payment, refund,
          or cancellation right that cannot lawfully be excluded or limited.
        </p>
      </>
    ),
  },
  {
    number: "05",
    title: "Delivery and Risk",
    icon: <FiTruck />,
    content: (
      <>
        <p>
          Delivery arrangements and estimated delivery dates will be
          communicated during the ordering process or in the relevant
          order confirmation.
        </p>
        <ul>
          <li>
            Delivery estimates are provided in good faith but may be
            affected by supplier availability, courier delays, or other
            circumstances beyond our reasonable control.
          </li>
          <li>
            Customers are responsible for providing a complete and
            accurate delivery address.
          </li>
          <li>
            Customers should inspect deliveries promptly and notify us
            of visible damage, missing items, or incorrect products.
          </li>
          <li>
            Any delivery, ownership, or risk-transfer arrangements will
            be governed by the applicable order terms and law.
          </li>
        </ul>
        <p>
          We will work with customers to resolve delivery issues in
          accordance with the applicable contractual and legal obligations.
        </p>
      </>
    ),
  },
  {
    number: "06",
    title: "Returns, Refunds and Warranties",
    icon: <FiShield />,
    content: (
      <>
        <p>
          Returns, replacements, refunds, and warranty claims are handled
          in accordance with the applicable order terms, manufacturer
          warranty, and relevant consumer protection laws.
        </p>
        <ul>
          <li>
            Customers should contact us before returning a product so
            that appropriate instructions can be provided.
          </li>
          <li>
            Products may need to be inspected and assessed before a
            return, replacement, or warranty claim is approved.
          </li>
          <li>
            Manufacturer warranties may be subject to separate conditions,
            exclusions, and claim procedures.
          </li>
          <li>
            Warranty coverage may depend on the product, its intended use,
            and the manufacturer's terms.
          </li>
          <li>
            Any applicable statutory rights remain unaffected by these terms.
          </li>
        </ul>
        <p>
          Do not assume that all products are eligible for change-of-mind
          returns. Any applicable return policy will be confirmed at the
          time of purchase or in the relevant sales documentation.
        </p>
      </>
    ),
  },
  {
    number: "07",
    title: "Customer Responsibilities",
    icon: <FiUser />,
    content: (
      <>
        <p>
          When using our website or purchasing our products and services,
          you agree to:
        </p>
        <ul>
          <li>Provide accurate and complete information.</li>
          <li>
            Use products and services for lawful purposes and in
            accordance with relevant instructions.
          </li>
          <li>
            Ensure that your hardware, software, and network environment
            meet the requirements of the products purchased.
          </li>
          <li>
            Maintain appropriate backups and security measures for your
            own systems and data.
          </li>
          <li>
            Avoid unauthorised access, interference, or misuse of our
            website and services.
          </li>
          <li>
            Pay amounts properly due under an accepted order or agreement.
          </li>
        </ul>
        <p>
          You are responsible for assessing whether a product or solution
          is suitable for your specific technical and business requirements,
          taking account of any professional advice agreed with us.
        </p>
      </>
    ),
  },
  {
    number: "08",
    title: "Website Use and Intellectual Property",
    icon: <FiLock />,
    content: (
      <>
        <p>
          Unless otherwise stated, the content on this website, including
          text, branding, graphics, layout, and original materials, is
          owned by or licensed to Alpha Edge Services.
        </p>
        <p>
          You may access and use the website for lawful personal or
          business purposes. You must not, without appropriate permission:
        </p>
        <ul>
          <li>
            Copy, reproduce, distribute, or commercially exploit our
            protected website content.
          </li>
          <li>
            Use our name, logo, or branding in a misleading manner.
          </li>
          <li>
            Attempt to disrupt, damage, or gain unauthorised access to
            the website or its underlying systems.
          </li>
          <li>
            Use the website in violation of applicable laws or third-party
            rights.
          </li>
        </ul>
        <p>
          Product names, logos, and trademarks belonging to third parties
          remain the property of their respective owners.
        </p>
      </>
    ),
  },
  {
    number: "09",
    title: "Limitation of Liability",
    icon: <FiAlertCircle />,
    content: (
      <>
        <p>
          We aim to provide reliable products, accurate information, and
          professional service. However, website content and general
          product information are provided subject to the limitations
          permitted by applicable law.
        </p>
        <p>
          To the extent permitted by law, Alpha Edge Services will not
          be responsible for losses arising from circumstances beyond
          our reasonable control or from a customer's improper use,
          unauthorised modification, or failure to follow applicable
          product instructions.
        </p>
        <p>
          Nothing in these terms excludes or restricts liability where
          such exclusion or restriction is prohibited by law, including
          applicable consumer rights and any liability that cannot
          lawfully be limited.
        </p>
        <p>
          Any agreed contractual limitations of liability must be
          interpreted in accordance with the applicable contract
          and governing law.
        </p>
      </>
    ),
  },
  {
    number: "10",
    title: "Privacy and Data Protection",
    icon: <FiDatabase />,
    content: (
      <>
        <p>
          When you contact us, request a quotation, or place an order,
          we may process personal and business information necessary
          to respond to your enquiry and provide our products or services.
        </p>
        <p>
          Our collection and use of personal information are explained
          in our Privacy Policy. Please review that policy to understand
          how information is handled and what rights may be available
          to you.
        </p>
        <p>
          We take reasonable steps to protect information and handle it
          in accordance with applicable data protection requirements.
        </p>
      </>
    ),
  },
  {
    number: "11",
    title: "Third-Party Products and Websites",
    icon: <FiGlobe />,
    content: (
      <>
        <p>
          Our website or services may refer to third-party manufacturers,
          suppliers, products, platforms, or websites.
        </p>
        <p>
          Third-party products and services may be governed by their own
          licence agreements, warranty conditions, privacy policies, and
          other terms. Customers should review those terms where relevant.
        </p>
        <p>
          We do not control third-party websites or services and are not
          responsible for their content or practices, except to the extent
          responsibility cannot lawfully be excluded.
        </p>
      </>
    ),
  },
  {
    number: "12",
    title: "Changes to These Terms",
    icon: <FiClock />,
    content: (
      <>
        <p>
          We may update these Terms and Conditions to reflect changes
          to our services, business practices, or legal requirements.
        </p>
        <p>
          Revised terms will be published on this page with an updated
          date. Changes will apply as permitted by applicable law and
          any existing contractual arrangements.
        </p>
        <p>
          For an existing order, the terms agreed at the time of the
          order will continue to apply unless a change is validly agreed
          or otherwise required by law.
        </p>
      </>
    ),
  },
  {
    number: "13",
    title: "Governing Law and Disputes",
    icon: <FiFileText />,
    content: (
      <>
        <p>
          These Terms and Conditions are subject to the laws applicable
          to the relevant transaction and the parties' contractual
          arrangements.
        </p>
        <p>
          If a dispute arises, we encourage customers to contact us
          first so that we can try to resolve the matter promptly and
          fairly.
        </p>
        <p>
          Nothing in this section removes any mandatory legal protections
          or rights that apply to a customer or transaction.
        </p>
      </>
    ),
  },
  {
    number: "14",
    title: "Contact Information",
    icon: <FiMail />,
    content: (
      <>
        <p>
          If you have questions about these Terms and Conditions,
          an order, or our products and services, please contact
          Alpha Edge Services.
        </p>
        <ul>
          <li>
            Email: info@gmail.com
          </li>
        </ul>
        <p>
          Please include your order reference, where applicable, and
          a description of your enquiry so that our team can assist you.
        </p>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-5 text-white gradient-bg-dark">
        <Container>
          <div className="mb-3">
            <span className="badge rounded-pill bg-warning text-st px-3 py-2">
              <FiShield className="me-2" />
              CLEAR TERMS. CONFIDENT SERVICE.
            </span>
          </div>

          <h1 className="fw-bold mb-3 text-white">
            Terms <span className="text-st">&amp; Conditions</span>
          </h1>

          <p className="text-white mb-3 col-lg-8">
            Please review the terms governing your use of Alpha Edge
            Services, including our IT hardware, networking products,
            quotations, orders, and related services.
          </p>

          <div className="small">
            <FiClock className="me-2" />
            Last updated: 13 October 2026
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
                  Clear terms. Trusted partnerships.
                </h4>

                <p className="text-dark small">
                  Our terms explain the responsibilities, processes,
                  and conditions that apply when you interact with
                  our business.
                </p>

                <hr />

                <h6 className="fw-bold text-uppercase mb-3">
                  On this page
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

            {/* Terms sections */}
            <Col lg="8">
              <div className="bg-white border rounded-4 shadow-sm p-4 mb-4">
                <div className="d-flex gap-3 align-items-start">

                  <div>
                    <h5 className="fw-bold">
                      Our commitment to clear business terms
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