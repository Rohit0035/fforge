"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  Collapse,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Container,
  InputGroup, Input, Button
} from "reactstrap";
import {
  FaChevronDown,
  FaBars,
  FaArrowLeft,
  FaTimes,
  FaChevronRight,
  FaMapMarkerAlt,
  FaPhone
} from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { FiSearch } from "react-icons/fi";


import "@/assets/styles/navbar.css";
import Logolight from "@/assets/images/logo-sm.png"


import menuData from "./menuData";
// import CityPopup from "./CityPopup";SSS
import Image from "next/image";
import Logo from "@/assets/images/logo-sm.png"
import TopHeader from "./TopHeader";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";
import { HiMiniBars3BottomLeft } from "react-icons/hi2";



export default function MainNavbar() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [expandedChild, setExpandedChild] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/website/categories");

        if (response.data.success) {
          setCategories(response.data.categories || []);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const dynamicMenuData = menuData.map((menu) => {
    if (menu.name === "Products") {
      return {
        ...menu,
        submenu: [
          {
            title: "Our Products",
            items: categories.map((category) => ({
              label: category.name,
              path: `/product?category=${category.slug}`,
            })),
          },
        ],
      };
    }

    return menu;
  });

  // citypopup
  const [modalOpen, setModalOpen] = useState(false);
  const toggleModal = () => setModalOpen(!modalOpen);

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
    setActiveSubmenu(null);
    setExpandedChild(null);
  };

  const openSubmenu = (menu) => {
    setActiveSubmenu(menu);
    setExpandedChild(null);
  };

  const closeSubmenu = () => setActiveSubmenu(null);

  const toggleChild = (child) => {
    setExpandedChild(expandedChild === child ? null : child);
  };

  const activeMenuData = dynamicMenuData.find((m) => m.name === activeSubmenu);

  return (
    <>
      <TopHeader />
      {/* === Main Navbar === */}
      <Navbar expand="lg" className="smart-navbar bg-white border-bottom py-1">
        <div className="container px-0 px-sm-auto">
          <div className="">
            {/* === Mobile Toggle === */}
            <div className="d-flex align-items-center w-100">
              <NavbarBrand href="/" className="fw-bold text-white fs-3 d-lg-none">
                <Image src={Logolight} alt="alphaedge" className="st-logo" />
              </NavbarBrand>
              {/* <span className="d-lg-none" style={{ marginTop: '0px' }}>
                <a href="#" onClick={toggleModal} className="text-st ms-2 me-3" >
                  <FaMapMarkerAlt size={20} />
                  <span className="small ms-1 d-none">Bangalore</span>
                </a>
              </span> */}
              {/* <div className="ms-auto right-grid d-flex justify-content-end d-lg-none">
                <UncontrolledDropdown>
                  <DropdownToggle caret color="primary" className="rounded-pill btn-danger w-100  btn btn-danger btn-sm px-4 ">
                    Login
                  </DropdownToggle>
                  <DropdownMenu style={{ zIndex: '9999 !important', position: 'absolute !important' }}>
                    <DropdownItem tag={Link} href="/signup">
                      Sign Up
                    </DropdownItem>

                    <DropdownItem tag={Link} href="/signin">
                      Sign In
                    </DropdownItem>
                  </DropdownMenu>
                </UncontrolledDropdown>
                <button className=" ms-2 btn btn-light btn-sm sm-2 px-4 fw-bold d-none d-sm-block" style={{ borderRadius: '100px' }}>
                  Post Property
                </button>
              </div> */}
              <div className="ms-auto right-grid d-flex justify-content-end d-lg-none">
                {/* <div className="d-block d-lg-none">
                  <InputGroup className="rounded-pill overflow-hidden border me-2 small ">
                    <Input
                      type="search"
                      placeholder="Search here..."
                      className="border-0 shadow-none ps-3"
                    />
                    <Button
                      color="light"
                      className="border-0 px-3 d-flex align-items-center justify-content-center"
                    >
                      <FiSearch size={20} />
                    </Button>
                  </InputGroup>
                </div> */}
                <button
                  className="btn btn-link text-dark d-lg-none fs-5 px-0 ms-3 me-2 fw-bold"
                  onClick={toggleSidebar}
                >
                  <HiMiniBars3BottomLeft size={24} />
                </button>
              </div>

            </div>

            {/* === Desktop Menu === */}
            <Collapse isOpen={true} navbar className="d-none d-lg-flex">
              <NavbarBrand href="/" className="fw-bold text-white fs-3">
                <Image src={Logolight} alt="alphaedge" className="st-logo" />
              </NavbarBrand>
              {/* <span className="" style={{ marginTop: '0px' }}>
                <a href="#" onClick={toggleModal} className="text-st ms-2" >
                  <FaMapMarkerAlt size={14} />
                  <span className="small ms-1 ">Bangalore</span>
                </a>
              </span> */}
              <Nav className="align-items-center ms-5" navbar>
                {dynamicMenuData.map((menu) => (
                  <NavItem key={menu.name} className="smart-megamenu-parent">
                    <Link
                      href={menu.path || "#"}
                      className="nav-link text-dark fw-bold"
                    >
                      {menu.name}
                      {menu.submenu && <FaChevronDown className="small ms-1" />}
                    </Link>

                    {/* === Mega Menu === */}
                    {menu.submenu && (
                      <div className="smart-megamenu shadow-sm p-3 bg-white">
                        <div className="row g-4">
                          {menu.submenu.map((sub, i) => (
                            <div key={i} className="col" style={{ width: "220px" }}>
                              <h6 className="fw-bold text-dark mb-1 txt-st-hide small ">
                                {sub.title}
                              </h6>
                              {/* <PerfectScrollbar
                                options={{
                                  suppressScrollX: true,
                                  wheelPropagation: false,
                                  minScrollbarLength: 30,
                                }}
                                style={{ maxHeight: "300px" }}
                              > */}
                                <ul className="list-unstyled st-ul-li">
                                  {sub.items.map((item, j) => (
                                    <li key={j} className="py-1 px-2">
                                      <Link
                                        href={item.path || "#"}
                                        className="text-decoration-none text-dark small"
                                      >
                                        {item.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              {/* </PerfectScrollbar> */}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </NavItem>
                ))}
              </Nav>

              <div className="ms-auto right-grid d-flex justify-content-end">
                {/* <Link href="/" className="me-3 d-none d-sm-block text-dark">
                   <div className="d-flex">
                       <FiPhoneCall size={40} className="me-2 mt-1 rounded-circle p-2 st-bg text-white" />
                       <div className="">
                           <p className="small mt-0 mb-0 ">Talk to our experts</p>
                            123 123 123 12
                       </div>
                   </div>
                </Link> */}
                {/* <InputGroup className="rounded-pill overflow-hidden border me-3" style={{width:"230px"}}>
                  <Input
                    type="search"
                    placeholder="Search here..."
                    className="border-0 shadow-none ps-3"
                  />

                  <Button
                    color="light"
                    className="border-0 px-4 d-flex align-items-center justify-content-center"
                  >
                    <FiSearch size={20} />
                  </Button>
                </InputGroup> */}

                <Link href="get-a-quote" className="btn btn-primary px-2" style={{ width: "150px" }}>
                  Get a Quote
                </Link>
                {/* <UncontrolledDropdown>
                  <DropdownToggle caret color="primary" className="rounded-pill btn-danger w-100  btn btn-danger  px-4 border-0 st-bg">
                    Login
                  </DropdownToggle>
                  <DropdownMenu className="border-0 shadow-sm" style={{ zIndex: '9999 !important', position: 'absolute !important' }}>
                    <DropdownItem tag={Link} href="/student/auth/login">
                      Login
                    </DropdownItem>
                    <DropdownItem tag={Link} href="/student/auth/register">
                      Register
                    </DropdownItem>
                  </DropdownMenu>
                </UncontrolledDropdown> */}
              </div>
            </Collapse>
          </div>
        </div>
      </Navbar>

      {/* === Mobile Sidebar === */}
      <div className={`smart-sidebar ${showSidebar ? "open" : ""}`}>
        <div className="sidebar-header d-flex align-items-center justify-content-between p-2 border-bottom">
          {activeSubmenu ? (
            <>
              <FaArrowLeft
                onClick={closeSubmenu}
                className="fs-5 cursor-pointer"
              />
              <h6 className="mb-0 fw-bold">{activeSubmenu}</h6>
              <FaTimes onClick={toggleSidebar} className="fs-5 cursor-pointer" />
            </>
          ) : (
            <>
              {/* <h5 className="mb-0 fw-bold">Menu</h5> */}
              <Image src={Logolight} alt="alphaedge" className="" width="50" />
              <FaTimes onClick={toggleSidebar} className="fs-5 cursor-pointer" />
            </>
          )}
        </div>

        {/* === Parent Menu === */}
        <div className={`sidebar-body ${activeSubmenu ? "hide" : ""}`}>
          <ul className="list-unstyled mb-0">
            {menuData.map((menu) => (
              <li
                key={menu.name}
                onClick={() =>
                  menu.submenu
                    ? openSubmenu(menu.name)
                    : (window.location.href = menu.path)
                }
              >
                {menu.name}
                {menu.submenu && <FaChevronRight className="float-end mt-1" />}
              </li>
            ))}
          </ul>
        </div>

        {/* === Submenu Body === */}
        <div className={`submenu-body ${activeSubmenu ? "show" : ""}`}>
          {activeMenuData && (
            <ul className="list-unstyled mb-0 p-0">
              {activeMenuData.submenu?.map((sub) => (
                <li key={sub.title}>
                  <div
                    className="d-flex justify-content-between align-items-center px-3 py-2"
                    onClick={() => toggleChild(sub.title)}
                  >
                    <span className="small fw-bold">{sub.title}</span>
                    <FaChevronDown
                      className={`small transition ${expandedChild === sub.title ? "rotate" : ""
                        }`}
                    />
                  </div>

                  <Collapse isOpen={expandedChild === sub.title}>
                    <ul className="list-unstyled ms-3 mt-1">
                      {sub.items.map((item, i) => (
                        <li key={i} className="w-100 small">
                          <Link
                            href={item.path || "#"}
                            className="text-decoration-none text-dark py-3"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Collapse >
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* === Overlay === */}
      <div
        className={`smart-sidebar-overlay ${showSidebar ? "show" : ""}`}
        onClick={toggleSidebar}
      ></div>

    </>
  );
}
