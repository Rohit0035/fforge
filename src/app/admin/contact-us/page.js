
"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Input,
    InputGroup,
    InputGroupText,
} from "reactstrap";

import DataTable from "react-data-table-component";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";

import api from "@/utils/axios";
import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

const ContactUsPage = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    // FETCH CONTACT ENQUIRIES
    const fetchContacts = async () => {
        try {
            setLoading(true);

            const res = await api.get("/contact");

            const responseData = res.data?.data ?? res.data;

            const contactList = Array.isArray(responseData)
                ? responseData
                : responseData?.contacts || [];

            setContacts(contactList);

        } catch (error) {
            console.error("Fetch contacts error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to fetch contact enquiries."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    // DELETE CONTACT ENQUIRY
    const handleDelete = async (id) => {
        if (!window.confirm(
            "Are you sure you want to delete this contact enquiry?"
        )) {
            return;
        }

        try {
            await api.delete(`/contact/${id}`);

            toast.success("Contact enquiry deleted successfully.");

            fetchContacts();

        } catch (error) {
            console.error("Delete contact error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to delete contact enquiry."
            );
        }
    };

    // SEARCH AND FILTER
    const filteredContacts = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        return contacts.filter((contact) =>
            [
                contact.name,
                contact.email,
                contact.phone,
                contact.company,
                contact.subject,
                contact.message,
            ].some((value) =>
                String(value || "").toLowerCase().includes(keyword)
            )
        );
    }, [contacts, search]);

    // TABLE COLUMNS
    const columns = [
        {
            name: "S.No",
            selector: (row) => row.sortOrder || row.id,
            sortable: true,
            width: "80px",
        },
        {
            name: "Name",
            selector: (row) => row.name,
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Email",
            selector: (row) => row.email,
            sortable: true,
            grow: 2,
        },
        {
            name: "Phone",
            selector: (row) => row.phone,
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Company",
            selector: (row) => row.company,
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Subject",
            selector: (row) => row.subject,
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Message",
            selector: (row) => row.message,
            sortable: true,
            wrap: true,
            grow: 2.5,
        },
        {
            name: "Action",
            cell: (row) => (
                <Button
                    color="danger"
                    outline
                    size="sm"
                    title="Delete enquiry"
                    onClick={() => handleDelete(row._id || row.id)}
                >
                    <FiTrash2 />
                </Button>
            ),
            width: "85px",
            center: true,
        },
    ];

    const customStyles = {
        headCells: {
            style: {
                fontWeight: "600",
                fontSize: "13px",
                backgroundColor: "#f8f9fa",
            },
        },
        cells: {
            style: {
                fontSize: "13px",
                paddingTop: "12px",
                paddingBottom: "12px",
            },
        },
    };

    return (
        <AdminLayout>
            <Breadcrumb
                title="Visitors"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Visitors", href: "#" },
                ]}
            />

            <section className="py-3 py-md-4">
                <Container>
                    <Card className="border-0 shadow-sm">
                        <CardBody>
                            <Row className="align-items-center mb-3 g-3">
                                <Col md={12}>
                                    <div className="d-flex justify-content-md-end">
                                        <div style={{
                                            width: "100%",
                                            maxWidth: "250px"
                                        }}>
                                            <InputGroup>
                                                <InputGroupText>
                                                    <FiSearch />
                                                </InputGroupText>

                                                <Input
                                                    placeholder="Search contact enquiries..."
                                                    value={search}
                                                    onChange={(e) =>
                                                        setSearch(e.target.value)
                                                    }
                                                />
                                            </InputGroup>
                                        </div>
                                    </div>
                                </Col>
                            </Row>

                            <DataTable
                                columns={columns}
                                data={filteredContacts}
                                customStyles={customStyles}
                                progressPending={loading}
                                pagination
                                paginationPerPage={10}
                                paginationRowsPerPageOptions={[
                                    10, 25, 50, 100
                                ]}
                                highlightOnHover
                                striped
                                responsive
                                persistTableHead
                                defaultSortFieldId={1}
                                noDataComponent={
                                    <div className="py-4 text-muted">
                                        No contact enquiries found.
                                    </div>
                                }
                            />
                        </CardBody>
                    </Card>
                </Container>
            </section>
        </AdminLayout>
    );
};

export default ContactUsPage;
