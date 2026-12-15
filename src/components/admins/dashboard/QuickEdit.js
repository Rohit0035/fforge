
"use client";

import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Button,
} from "reactstrap";
import {
  FaImages,
  FaBoxesStacked,
  FaScrewdriverWrench,
  FaGear,
  FaArrowRight,
  FaEye,
  FaStar,
  FaTags,
} from "react-icons/fa6";

const quickActions = [
  {
    id: 1,
    title: "Hero slides",
    description: "Homepage banner images and headlines",
    icon: FaImages,
    iconClass: "bg-primary-subtle text-primary",
    href: "/admin/hero-slides",
  },
  {
    id: 2,
    title: "Products",
    description: "Add, edit, import from Excel, pick Top 10",
    icon: FaBoxesStacked,
    iconClass: "bg-warning-subtle text-warning",
    href: "/admin/products",
  },
  {
    id: 3,
    title: "Services",
    description: "What We Do cards and the quote form list",
    icon: FaScrewdriverWrench,
    iconClass: "bg-success-subtle text-success",
    href: "/admin/services",
  },
  {
    id: 4,
    title: "Site settings",
    description: "Phone, email, address, social links",
    icon: FaGear,
    iconClass: "bg-info-subtle text-info",
    href: "/admin/settings",
  },
];

const QuickEdit = () => {
  const handleNavigate = (href) => {
    window.location.href = href;
  };

  return (
    <Card className="border-0 rounded-4 shadow-sm h-100 overflow-hidden">
      <CardHeader className="bg-white border-bottom px-3 py-3">
        <div className="d-flex align-items-center gap-2">
          <div>
            <h5 className="fw-bold text-dark mb-0">
              Quick edit
            </h5>
            <small className="">
              Manage your website content
            </small>
          </div>
        </div>
      </CardHeader>

      <CardBody className="p-2 ">
        <div className="d-flex flex-column gap-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;

            return (
              <button
                key={action.id}
                type="button"
                onClick={() => handleNavigate(action.href)}
                className="btn bg-white border rounded-4 p-2
                  text-start w-100"
              >
                <div className="d-flex align-items-center gap-3">
                  <div
                    className={`${action.iconClass}
                      rounded-3 d-flex align-items-center
                      justify-content-center flex-shrink-0`}
                    style={{ width: 48, height: 48 }}
                  >
                    <Icon size={19} />
                  </div>

                  <div className="flex-grow-1 overflow-hidden">
                    <div className="fw-semibold text-dark mb-1">
                      {action.title}
                    </div>

                    <div className="small ">
                      {action.description}
                    </div>
                  </div>

                  <FaArrowRight
                    className="text-secondary flex-shrink-0"
                    size={15}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
};

export default QuickEdit;
