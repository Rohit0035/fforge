// "use client";

// import React from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   Button,
//   Badge,
//   Accordion,
//   AccordionItem,
//   AccordionHeader,
//   AccordionBody,
// } from "reactstrap";

// import {
//   FaCloud,
//   FaHeadset,
//   FaNetworkWired,
//   FaServer,
//   FaShieldAlt,
//   FaChartLine,
//   FaCheckCircle,
//   FaArrowRight,
//   FaCogs,
//   FaLaptop,
//   FaWifi,
//   FaDatabase,
//   FaRoute,
//   FaSearch,
//   FaClipboardCheck,
//   FaRocket,
// } from "react-icons/fa";
// import serimg from "@/assets/images/ser-hero.png"
// import Image from "next/image";
// import ConsultationSection from "@/components/website/common/ConsultationSection";
// import HowWeWork from "@/components/website/abouts/HowWeWork";
// import FAQ from "@/components/website/FAQ ";

// const ServicesPage = () => {
//   const services = [
//     {
//       icon: FaCloud,
//       number: "01",
//       title: "Cloud Solutions",
//       description:
//         "Modern cloud infrastructure designed to help businesses migrate, scale, protect data and operate more efficiently.",
//       features: [
//         "Cloud migration and deployment",
//         "Cloud infrastructure management",
//         "Cloud backup and recovery",
//         "Hybrid cloud environments",
//         "Cloud security and access management",
//         "Cloud monitoring and optimisation",
//       ],
//     },
//     {
//       icon: FaHeadset,
//       number: "02",
//       title: "Managed IT Support",
//       description:
//         "Reliable day-to-day IT support that keeps employees productive, systems available and technology issues under control.",
//       features: [
//         "Business IT helpdesk",
//         "Proactive infrastructure monitoring",
//         "Computer and device management",
//         "IT security support",
//         "Backup and recovery management",
//         "Technical consultancy",
//       ],
//     },
//     {
//       icon: FaNetworkWired,
//       number: "03",
//       title: "Networking & Infrastructure",
//       description:
//         "Reliable network infrastructure connecting your people, devices, applications and business systems securely.",
//       features: [
//         "Network design and deployment",
//         "Network switches",
//         "Routers and firewalls",
//         "Business wireless networks",
//         "Network security and segmentation",
//         "Network monitoring and support",
//       ],
//     },
//   ];

//   const capabilities = [
//     {
//       icon: FaCloud,
//       title: "Cloud Infrastructure",
//       text:
//         "Scalable cloud environments for applications, workloads, data and remote business operations.",
//     },
//     {
//       icon: FaServer,
//       title: "IT Infrastructure",
//       text:
//         "Reliable servers, computing hardware and infrastructure designed around your business requirements.",
//     },
//     {
//       icon: FaNetworkWired,
//       title: "Business Networking",
//       text:
//         "Secure switching, routing and connectivity infrastructure built for dependable performance.",
//     },
//     {
//       icon: FaShieldAlt,
//       title: "IT Security",
//       text:
//         "Practical security controls designed to protect users, devices, infrastructure and business data.",
//     },
//     {
//       icon: FaDatabase,
//       title: "Backup & Recovery",
//       text:
//         "Business continuity solutions that help protect important systems and data against disruption.",
//     },
//     {
//       icon: FaChartLine,
//       title: "Monitoring & Optimisation",
//       text:
//         "Proactive visibility into infrastructure performance, availability and potential technology issues.",
//     },
//   ];

//   const process = [
//     {
//       icon: FaSearch,
//       title: "Assess",
//       text:
//         "We understand your existing IT environment, infrastructure, users, applications and business priorities.",
//     },
//     {
//       icon: FaClipboardCheck,
//       title: "Plan",
//       text:
//         "We create a practical technology roadmap covering infrastructure, security, support and future requirements.",
//     },
//     {
//       icon: FaCogs,
//       title: "Implement",
//       text:
//         "Our team helps deploy the required hardware, software, cloud services and network infrastructure.",
//     },
//     {
//       icon: FaHeadset,
//       title: "Manage",
//       text:
//         "Ongoing support, monitoring and maintenance help keep your technology reliable and available.",
//     },
//     {
//       icon: FaRocket,
//       title: "Improve",
//       text:
//         "We continually identify opportunities to improve performance, security, scalability and efficiency.",
//     },
//   ];

//   const faqs = [
//     {
//       question: "What IT services does Alpha Edge IT Services provide?",
//       answer:
//         "Alpha Edge IT Services provides cloud solutions, managed IT support and networking infrastructure services, together with related hardware, security, backup, monitoring and technology consultancy.",
//     },
//     {
//       question: "Can you manage our existing IT infrastructure?",
//       answer:
//         "Yes. We can work with your existing infrastructure and provide practical support, monitoring, maintenance and improvement recommendations without requiring unnecessary technology changes.",
//     },
//     {
//       question: "Can you supply IT hardware as part of your services?",
//       answer:
//         "Yes. Hardware can be supplied alongside infrastructure requirements including servers, networking equipment, switches, routers, firewalls, storage, optics, cabling and other business IT equipment.",
//     },
//     {
//       question: "Do you support small and growing businesses?",
//       answer:
//         "Yes. Our services can be adapted to the requirements of small businesses, growing organisations and established business environments.",
//     },
//     {
//       question: "Can cloud, networking and managed IT support work together?",
//       answer:
//         "Absolutely. These services are closely connected. Reliable networking supports cloud access, managed IT keeps users and systems running effectively, while cloud infrastructure provides scalable applications and data services.",
//     },
//   ];

//   return (
//     <>
//       <section className="bg-light py-4" data-aos="zoom-in">
//         <Container>
//           <Row className="align-items-center">
//             <Col lg="6" className="my-2">
//               <Badge
//                 color="light"
//                 className="border text-st px-3 py-2 mb-3"
//               >
//                 ALPHA EDGE IT SERVICES
//               </Badge>

//               <h1 className=" fw-bold text-dark mb-3">
//                 Full-Spectrum <span className="text-st">IT Services</span> for Modern Business
//               </h1>

//               <p className=" mb-4">
//                 From cloud platforms to managed support and network
//                 infrastructure, Alpha Edge IT Services helps businesses build,
//                 manage and improve reliable technology environments.
//               </p>



//               <div className="d-flex flex-wrap gap-3">
//                 <Button
//                   color="primary"
//                   href="/contact"
//                   className="px-4 py-3"
//                 >
//                   Talk to Our IT Team
//                   <FaArrowRight className="ms-2" />
//                 </Button>

//                 <Button
//                   outline
//                   color="primary"
//                   href="/product"
//                   className="px-4 py-3"
//                 >
//                   Explore IT Hardware
//                 </Button>
//               </div>
//             </Col>

//             <Col lg="6" className="my-2">
//               <Image src={serimg} alt="alfa-edge" className="w-100 gsap-float" />
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       <section className="py-5 bg-white">
//         <Container>
//           <div className="text-center mb-3">
//             <span className="text-st fw-bold text-uppercase">
//               Our Services
//             </span>
//             <h2 className=" fw-bold mt-2">
//               Technology Services Built Around Your Business
//             </h2>
//             <p className=" mx-auto mb-0">
//               Three connected service areas covering the core technology
//               requirements of modern businesses.
//             </p>
//           </div>

//           <Row className="">
//             {services.map((service, index) => {
//               const Icon = service.icon;

//               return (
//                 <Col lg="4" md="6" key={index} className="my-1" data-aos="zoom-in">
//                   <Card className="border-0 shadow-sm rounded-4 h-100 gradient-bg-dark">
//                     <CardBody className="p-3">
//                       <div className="d-flex justify-content-between align-items-start mb-2">
//                         <div className="bg-primary bg-opacity-10 rounded-3 p-3 gsap-float">
//                           <Icon
//                             size={28}
//                             className="text-st"
//                           />
//                         </div>

//                         <span className="display-6 fw-bold text-st opacity-25">
//                           {service.number}
//                         </span>
//                       </div>

//                       <h3 className="h4 fw-bold mb-2 text-white">
//                         {service.title}
//                       </h3>

//                       <p className=" mb-2 text-white">
//                         {service.description}
//                       </p>

//                       <div className="d-flex flex-column gap-2">
//                         {service.features.map((feature, featureIndex) => (
//                           <div
//                             key={featureIndex}
//                             className="d-flex gap-2"
//                           >
//                             <FaCheckCircle className="text-white mt-1 flex-shrink-0" />
//                             <span className="small text-white">
//                               {feature}
//                             </span>
//                           </div>
//                         ))}
//                       </div>
//                     </CardBody>
//                   </Card>
//                 </Col>
//               );
//             })}
//           </Row>
//         </Container>
//       </section>

//       <section className="bg-light py-4">
//         <Container>
//           <Row className="align-items-center mb-2">
//             <Col lg="7">
//               <span className="text-st fw-semibold text-uppercase">
//                 Complete IT Capability
//               </span>

//               <h2 className="fw-bold mt-2 mb-3">
//                 Everything Your Technology Environment Needs
//               </h2>
//             </Col>

//             <Col lg="5">
//               <p className="mb-0" data-aos="zoom-in">
//                 Our services work together to create a more reliable,
//                 secure and manageable technology environment.
//               </p>
//             </Col>
//           </Row>

//           <Row className="">
//             {capabilities.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <Col md="6" lg="4" key={index} className="my-2" data-aos="zoom-in">
//                   <Card className="border-0 shadow-sm rounded-4 h-100">
//                     <CardBody className="p-3">
//                       <div className="gradient-bg-dark rounded-3 p-2 d-inline-flex mb-2 gsap-float">
//                         <Icon
//                           size={24}
//                           className="text-st"
//                         />
//                       </div>

//                       <h3 className="h5 fw-bold mb-2">
//                         {item.title}
//                       </h3>

//                       <p className=" mb-0">
//                         {item.text}
//                       </p>
//                     </CardBody>
//                   </Card>
//                 </Col>
//               );
//             })}
//           </Row>
//         </Container>
//       </section>

//       <section className="bg-white py-4">
//         <Container>
//           <Row className="align-items-center">
           
//             <Col lg="7" className="my-2">
//               <Row className="">
//                 <Col md="6" className="my-2">
//                   <Card className="border-0 shadow-sm rounded-4 h-100  bg-light">
//                     <CardBody className="p-4">
//                       <FaShieldAlt
//                         size={28}
//                         className="text-st mb-3"
//                       />

//                       <h3 className="h5 fw-bold">
//                         Security-Minded
//                       </h3>

//                       <p className="small  mb-0">
//                         Security considered across infrastructure,
//                         connectivity, devices and business data.
//                       </p>
//                     </CardBody>
//                   </Card>
//                 </Col>

//                 <Col md="6" className="my-2">
//                   <Card className="border-0 shadow-sm rounded-4 h-100 bg-light">
//                     <CardBody className="p-4">
//                       <FaChartLine
//                         size={28}
//                         className="text-st mb-3"
//                       />

//                       <h3 className="h5 fw-bold">
//                         Built to Scale
//                       </h3>

//                       <p className="small  mb-0">
//                         Technology designed to support changing users,
//                         workloads and business requirements.
//                       </p>
//                     </CardBody>
//                   </Card>
//                 </Col>

//                 <Col md="6" className="my-2">
//                   <Card className="border-0 shadow-sm rounded-4 h-100  bg-light">
//                     <CardBody className="p-4">
//                       <FaHeadset
//                         size={28}
//                         className="text-st mb-3"
//                       />

//                       <h3 className="h5 fw-bold">
//                         Responsive Support
//                       </h3>

//                       <p className="small  mb-0">
//                         Practical technical assistance when your
//                         business needs it.
//                       </p>
//                     </CardBody>
//                   </Card>
//                 </Col>

//                 <Col md="6" className="my-2">
//                   <Card className="border-0 shadow-sm rounded-4 h-100  bg-light">
//                     <CardBody className="p-4">
//                       <FaServer
//                         size={28}
//                         className="text-st mb-3"
//                       />

//                       <h3 className="h5 fw-bold">
//                         Infrastructure Expertise
//                       </h3>

//                       <p className="small  mb-0">
//                         Hardware, networking, cloud and infrastructure
//                         expertise under one roof.
//                       </p>
//                     </CardBody>
//                   </Card>
//                 </Col>
//               </Row>
//             </Col>
//              <Col lg="5" className="my-2">
//               <span className="text-st fw-semibold text-uppercase">
//                 Why Alpha Edge
//               </span>

//               <h2 className=" fw-bold mt-2">
//                 Technology With a Business-First Mindset
//               </h2>

//               <p className="">
//                 We focus on practical technology solutions that help
//                 businesses operate reliably today while preparing for
//                 tomorrow.
//               </p>
//             </Col>

//           </Row>
//         </Container>
//       </section>

//       <HowWeWork />
//       <ConsultationSection />
//       <FAQ/>
//     </>
//   );
// };

// export default ServicesPage;