"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  Container,
} from "reactstrap";

import {
  FiHome,
  FiChevronRight,
} from "react-icons/fi";

const Breadcrumbs = ({
  items = [],
  title,
}) => {
  return (
    <section className="py-3 bg-light small">
      <Container>

        <div className="d-flex flex-column gap-2">

          {title && (
            <h1 className="h4 fw-bold mb-0 text-dark">
              {title}
            </h1>
          )}

          <Breadcrumb className="mb-0">

            <BreadcrumbItem>
              <a
                href="/"
                className="text-decoration-none text-secondary d-inline-flex align-items-center"
              >
                <FiHome size={15} className="me-1" />
                Home
              </a>
            </BreadcrumbItem>

            {items.map((item, index) => {
              const isLast = index === items.length - 1;

              return (
                <BreadcrumbItem
                  key={index}
                  active={isLast}
                >
                  {isLast ? (
                    <span className="fw-medium text-dark">
                      {item.label}
                    </span>
                  ) : (
                    <a
                      href={item.href}
                      className="text-decoration-none text-secondary"
                    >
                      {item.label}
                    </a>
                  )}
                </BreadcrumbItem>
              );
            })}

          </Breadcrumb>

        </div>

      </Container>
    </section>
  );
};

export default Breadcrumbs;