"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaHome,
  FaLayerGroup,
  FaThLarge,
  FaUsers,
  FaChartPie,
  FaCog,
  FaFileAlt,
  FaLifeRing,
  FaChevronDown,
  FaChevronRight,
  FaTimes,
  FaEnvelope,
  FaImage,
  FaChartLine,
  FaList,
  FaTools,
  FaBox,
  FaStar,
  FaImages,
  FaLock,

} from "react-icons/fa";
import logo from "@/assets/images/logo-circle.png"
import Image from "next/image";
import { signOut } from "next-auth/react";

const navigation = [
  {
    label: "Dashboard",
    icon: FaHome,
    href: "/admin",
  },
  {
    label: "Enquiries",
    icon: FaEnvelope,
    href: "/admin/enquiries",
  },
  {
    label: "Hero slides",
    icon: FaImage,
    href: "/admin/hero-slides",
  },
  {
    label: "Home Ads Banner",
    icon: FaImages,
    href: "/admin/ads-banner",
  },
  // {
  //   label: "What we supply",
  //   icon: FaList,
  //   href: "/admin/what-we-supply",
  // },
  // {
  //   label: "Expertise photos",
  //   icon: FaImage,
  //   href: "/admin/expertise-photos",
  // },

  {
    label: "Category",
    icon: FaBox,
    href: "/admin/category",
  },

  {
    label: "Products",
    icon: FaBox,
    href: "/admin/product-list",
  },

  {
    label: "Services",
    icon: FaTools,
    href: "/admin/services",
  },
  // {
  //   label: "Who We Are",
  //   icon: FaLayerGroup,
  //   href: "/admin/who-we-are",
  // },

  {
    label: "Reviews",
    icon: FaStar,
    href: "/admin/product-reviews",
  },
  {
    label: "Visitors",
    icon: FaChartLine,
    href: "/admin/contact-us",
  },

  {
    label: "Admin Users",
    icon: FaUsers,
    href: "/admin/users",
  },

  {
    label: "Site settings",
    icon: FaCog,
    href: "/admin/site-settings",
  },

  // {
  //   label: "Users",
  //   icon: FaUsers,
  //   children: [
  //     { label: "All Users", href: "/admin/users" },
  //     { label: "Add User", href: "/admin/users/add" },
  //     { label: "Roles", href: "/admin/users/roles" },
  //   ],
  // },

];

const AdminSidebar = ({ collapsed, mobileOpen, onClose }) => {
  const pathname = usePathname();

  const [expanded, setExpanded] = useState({
    Layouts: pathname.startsWith("/admin/layouts"),
    Users: pathname.startsWith("/admin/users"),
  });

  const toggleMenu = (label) => {
    setExpanded((previous) => ({
      ...previous,
      [label]: !previous[label],
    }));
  };

  const isActive = (href) => {
    if (href === "/admin") return pathname === "/admin";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside
      className={`nxt-admin-sidebar ${collapsed ? "nxt-sidebar-mini" : ""
        } ${mobileOpen ? "nxt-sidebar-mobile-open" : ""}`}
    >
      <div className="nxt-sidebar-brand ">
        <Link href="/admin" className="nxt-brand-link" onClick={onClose}>
          <span className="">
            <Image src={logo} alt="alfaedge" className="" width={50} />
          </span>
          <span className="nxt-brand-name">Alfa Edge</span>
        </Link>

        <button
          type="button"
          className="nxt-mobile-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <FaTimes />
        </button>
      </div>

      <div className="nxt-sidebar-scroll">
        <div className="nxt-nav-caption">NAVIGATION</div>

        <nav className="nxt-admin-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            const hasChildren = Boolean(item.children);
            const isExpanded = Boolean(expanded[item.label]);

            const childActive = item.children?.some((child) =>
              isActive(child.href)
            );

            return (
              <div className="nxt-nav-group" key={item.label}>
                {hasChildren ? (
                  <button
                    type="button"
                    title={collapsed ? item.label : undefined}
                    className={`nxt-nav-link ${childActive ? "nxt-nav-active" : ""
                      }`}
                    onClick={() => toggleMenu(item.label)}
                  >
                    <Icon className="nxt-nav-icon" />

                    <span className="nxt-nav-label">
                      {item.label}
                    </span>

                    {item.badge && (
                      <span className="nxt-nav-badge">
                        {item.badge}
                      </span>
                    )}

                    <span className="nxt-nav-chevron">
                      {isExpanded ? (
                        <FaChevronDown />
                      ) : (
                        <FaChevronRight />
                      )}
                    </span>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    className={`nxt-nav-link ${isActive(item.href) ? "nxt-nav-active" : ""
                      }`}
                    onClick={onClose}
                  >
                    <Icon className="nxt-nav-icon" />
                    <span className="nxt-nav-label">{item.label}</span>
                  </Link>
                )}

                {hasChildren && isExpanded && !collapsed && (
                  <div className="nxt-submenu">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`nxt-submenu-link ${isActive(child.href)
                          ? "nxt-submenu-active"
                          : ""
                          }`}
                        onClick={onClose}
                      >
                        <span className="nxt-submenu-dot" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link
              href="#"
              title="Logout"
              className="nxt-nav-link"
              onClick={() =>
                signOut({ callbackUrl: "/admin/login" })
              }
            >
              <FaLock />
              <span className="nxt-nav-label">Logout</span>
            </Link>
        </nav>
      </div>

      <div className="nxt-sidebar-bottom">
        <Link href="/admin/profile">
          <div className="nxt-sidebar-user">
            <div className="nxt-user-avatar">JW</div>

            <div className="nxt-user-details">
              <strong>Joseph William</strong>
              <span>Administrator</span>
            </div>
          </div>
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;