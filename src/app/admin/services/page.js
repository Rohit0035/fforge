
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Input,
    Badge,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
    FiPlus,
    FiEdit,
    FiTrash2,
    FiCloud,
    FiHeadphones,
    FiGlobe,
} from "react-icons/fi";

import { z } from "zod";
import toast from "react-hot-toast";

import api from "@/utils/axios";
import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";
import ServiceFormModal from "@/components/admins/servicesblock/ServiceFormModal";

// ========================================
// ZOD VALIDATION
// ========================================

const serviceSchema = z.object({
    serviceNumber: z.string().trim().optional(),
    title: z.string().trim().min(1, "Service title is required"),
    slug: z.string().trim().min(1, "Slug is required"),
    icon: z.string().min(1, "Please select an icon"),
    shortDescription: z.string().trim().min(1, "Short description is required"),
    description: z.string().trim().min(1, "Description is required"),
    features: z.array(
        z.string().trim().min(1, "Feature cannot be empty")
    ).min(1, "Please add at least one feature"),
    status: z.enum(["Active", "Inactive"]),
});

// ========================================
// HELPERS
// ========================================

const getServiceId = (service) => service._id || service.id;

const ServiceIcon = ({ icon }) => {
    switch (icon) {
        case "cloud":
            return <FiCloud size={22} />;

        case "support":
            return <FiHeadphones size={22} />;

        case "network":
            return <FiGlobe size={22} />;

        default:
            return <FiGlobe size={22} />;
    }
};

// ========================================
// EXPANDED SERVICE
// ========================================

const ExpandedService = ({ service }) => {
    return (
        <div className="p-3 p-md-4 bg-light">
            <Row>
                <Col lg={4} className="mb-3">
                    <h6 className="fw-bold">Service Information</h6>

                    <p className="mb-2">
                        <strong>Service Number:</strong> {service.serviceNumber}
                    </p>

                    <p className="mb-2">
                        <strong>Slug:</strong> {service.slug}
                    </p>

                    <p className="mb-2">
                        <strong>Icon:</strong> {service.icon}
                    </p>

                    <p className="mb-2">
                        <strong>Status:</strong>{" "}
                        <Badge color={service.status === "Active" ? "success" : "secondary"}>
                            {service.status}
                        </Badge>
                    </p>
                </Col>

                <Col lg={8} className="mb-3">
                    <h6 className="fw-bold">Full Description</h6>

                    <p className="text-muted mb-0">
                        {service.description || "No full description added."}
                    </p>
                </Col>

                <Col md={12}>
                    <hr />

                    <h6 className="fw-bold mb-3">Service Features</h6>

                    <Row>
                        {(service.features || []).map((feature, index) => (
                            <Col md={6} lg={4} key={index} className="mb-2">
                                <div className="d-flex align-items-start">
                                    <span className="text-success me-2">✓</span>
                                    <span>{feature}</span>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>
        </div>
    );
};

// ========================================
// MAIN COMPONENT
// ========================================

const ServiceList = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [expandedId, setExpandedId] = useState(null);

    // ========================================
    // FETCH SERVICES
    // ========================================

    const fetchServices = async () => {
        try {
            setLoading(true);

            const res = await api.get("/service");

            const responseData = res.data?.data ?? res.data;

            const serviceList = Array.isArray(responseData)
                ? responseData
                : responseData?.services || [];

            setServices(serviceList);

        } catch (error) {
            console.error("Fetch services error:", error);

            toast.error(
                error.response?.data?.message || "Failed to fetch services."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    // ========================================
    // MODAL
    // ========================================

    const toggleModal = () => {
        setModalOpen((prev) => !prev);
    };

    const handleAdd = () => {
        setSelectedService(null);
        setModalOpen(true);
    };

    const handleEdit = (service) => {
        setSelectedService(service);
        setModalOpen(true);
    };

    // ========================================
    // ADD / UPDATE SERVICE
    // ========================================

    const handleSave = async (data) => {
        try {
            const formData = new FormData();

            formData.append("serviceNumber", data.serviceNumber || "");
            formData.append("title", data.title);
            formData.append("slug", data.slug);
            formData.append("shortDescription", data.shortDescription);
            formData.append("description", data.description);
            formData.append("icon", data.icon);
            formData.append("status", data.status);

            // Features as JSON string
            formData.append("features", JSON.stringify(data.features));

            // Image is optional
            if (data.image instanceof File) {
                formData.append("image", data.image);
            }

            if (selectedService) {
                const id = selectedService._id || selectedService.id;

                await api.put(`/service/${id}`, formData);

                toast.success("Service updated successfully.");
            } else {
                await api.post("/service", formData);

                toast.success("Service added successfully.");
            }

            setModalOpen(false);
            setSelectedService(null);

            await fetchServices();

        } catch (error) {
            console.error("Save service error:", error);

            toast.error(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        }
    };

    // ========================================
    // DELETE SERVICE
    // ========================================

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this service?")) {
            return;
        }

        try {
            await api.delete(`/service/${id}`);

            toast.success("Service deleted successfully.");

            if (expandedId === id) {
                setExpandedId(null);
            }

            await fetchServices();

        } catch (error) {
            console.error("Delete service error:", error);

            toast.error(
                error.response?.data?.message || "Failed to delete service."
            );
        }
    };

    // ========================================
    // TOGGLE SERVICE STATUS
    // ========================================

    const toggleStatus = async (row) => {
        const id = getServiceId(row);

        const newStatus =
            row.status === "Active" ? "Inactive" : "Active";

        try {
            await api.patch(`/service/${id}`, {
                status: newStatus,
            });

            toast.success("Service status updated.");

            await fetchServices();

        } catch (error) {
            console.error("Status update error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to update service status."
            );
        }
    };

    // ========================================
    // SEARCH AND FILTER
    // ========================================

    const filteredServices = useMemo(() => {
        return services.filter((service) => {
            const searchText = search.toLowerCase();

            return (
                (service.title || "").toLowerCase().includes(searchText) ||
                (service.slug || "").toLowerCase().includes(searchText) ||
                (service.shortDescription || "").toLowerCase().includes(searchText) ||
                (service.features || []).some((feature) =>
                    feature.toLowerCase().includes(searchText)
                )
            );
        });
    }, [services, search]);

    // ========================================
    // TABLE COLUMNS
    // ========================================

    const columns = [
        {
            name: "Service",
            selector: (row) => row.title,
            sortable: true,
            grow: 2,
            cell: (row) => (
                <div className="d-flex align-items-center py-2">
                    <div className="bg-light rounded p-3 me-3 text-primary">
                        <ServiceIcon icon={row.icon} />
                    </div>

                    <div>
                        <div className="fw-semibold">{row.title}</div>

                        <small className="text-muted">
                            Service #{row.serviceNumber}
                        </small>
                    </div>
                </div>
            ),
        },
        {
            name: "Description",
            selector: (row) => row.shortDescription,
            grow: 3,
            wrap: true,
        },
        {
            name: "Features",
            selector: (row) => row.features?.length || 0,
            sortable: true,
            center: true,
            cell: (row) => (
                <Badge color="info" pill>
                    {row.features?.length || 0} Features
                </Badge>
            ),
        },
        {
            name: "Status",
            selector: (row) => row.status,
            sortable: true,
            center: true,
            cell: (row) => (
                <Badge
                    color={row.status === "Active" ? "success" : "secondary"}
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleStatus(row)}
                    title="Click to change status"
                >
                    {row.status}
                </Badge>
            ),
        },
        {
            name: "Actions",
            right: true,
            cell: (row) => (
                <div className="d-flex align-items-center gap-2">
                    <Button
                        color="primary"
                        outline
                        size="sm"
                        className="p-2 rounded-2"
                        title="Edit Service"
                        onClick={() => handleEdit(row)}
                    >
                        <FiEdit />
                    </Button>

                    <Button
                        color="danger"
                        outline
                        size="sm"
                        className="p-2 rounded-2"
                        title="Delete Service"
                        onClick={() => handleDelete(getServiceId(row))}
                    >
                        <FiTrash2 />
                    </Button>
                </div>
            ),
        },
    ];

    const ExpandedComponent = ({ data }) => (
        <ExpandedService service={data} />
    );

    // ========================================
    // UI
    // ========================================

    return (
        <AdminLayout>
            <Breadcrumb
                title="Services"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Services", href: "#" },
                ]}
            />

            <section className="py-3 py-md-4">
                <Container>
                    <Card className="border-0 shadow-sm">
                        <CardBody>
                            <Row className="mb-3">
                                <Col md={6} lg={6}>
                                    <div className="position-relative">
                                        <Input
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                            placeholder="Search services..."
                                        />
                                    </div>
                                </Col>

                                <Col
                                    md={6}
                                    className="text-md-end mt-3 mt-md-0"
                                >
                                    <Button
                                        color="primary"
                                        onClick={handleAdd}
                                    >
                                        <FiPlus className="me-2" />
                                        Add Service
                                    </Button>
                                </Col>
                            </Row>

                            <DataTable
                                columns={columns}
                                data={filteredServices}
                                progressPending={loading}
                                pagination
                                highlightOnHover
                                responsive
                                striped
                                expandableRows
                                expandableRowsComponent={ExpandedComponent}
                                expandableRowExpanded={(row) =>
                                    getServiceId(row) === expandedId
                                }
                                onRowExpandToggled={(expanded, row) => {
                                    setExpandedId(
                                        expanded ? getServiceId(row) : null
                                    );
                                }}
                                noDataComponent={
                                    <div className="py-4 text-muted">
                                        No services found.
                                    </div>
                                }
                                paginationPerPage={10}
                                paginationRowsPerPageOptions={[5, 10, 20, 50]}
                            />
                        </CardBody>
                    </Card>

                    <ServiceFormModal
                        isOpen={modalOpen}
                        toggle={toggleModal}
                        service={selectedService}
                        onSave={handleSave}
                    />
                </Container>
            </section>
        </AdminLayout>
    );
};

export default ServiceList;
