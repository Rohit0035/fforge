"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
    InputGroup,
    InputGroupText,
} from "reactstrap";
import DataTable from "react-data-table-component";
import {
    FiPlus,
    FiEdit,
    FiTrash2,
    FiSearch,
    FiX,
} from "react-icons/fi";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import api from "@/utils/axios";
import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

// Zod validation schema
const categorySchema = z.object({
    name: z.string().trim().min(1, "Category name is required"),
    slug: z.string().trim().min(1, "Slug is required"),
    parentId: z.string().optional().nullable(),
    sortOrder: z.coerce.number().min(1, "Sort order must be at least 1"),
    status: z.enum(["Active", "Inactive"]),
});

const CategoryMaster = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    const [modal, setModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");

    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            name: "",
            slug: "",
            parentId: "",
            sortOrder: 1,
            status: "Active",
        },
    });

    // Reactstrap's Input needs `innerRef`, not `ref`
    const reg = (field, options) => {
        const { ref, ...rest } = register(field, options);
        return { ...rest, innerRef: ref };
    };

    // FETCH CATEGORIES
    const fetchCategories = async () => {
        try {
            setLoading(true);
            const res = await api.get("/category");
            const responseData = res.data?.data ?? res.data;
            const categoryList = Array.isArray(responseData)
                ? responseData
                : responseData?.categories || [];
            
            setCategories(categoryList);
        } catch (error) {
            console.error("Fetch categories error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch categories");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const toggleModal = () => {
        setModal((prev) => !prev);
    };

    const openAddModal = () => {
        setEditingId(null);
        setSelectedImage(null);
        setImagePreview("");

        reset({
            name: "",
            slug: "",
            parentId: "",
            sortOrder: categories.length + 1,
            status: "Active",
        });
        
        setModal(true);
    };

    const openEditModal = (category) => {
        setEditingId(category._id || category.id);
        setSelectedImage(null);
        setImagePreview(category.image || category.imageUrl || "");

        reset({
            name: category.name || "",
            slug: category.slug || "",
            parentId: category.parentId?._id || category.parentId,
            sortOrder: category.sortOrder || 1,
            status: category.status || "Active",
        });

        setModal(true);
    };

    // Auto-generate slug when typing name
    const handleNameChange = (e) => {
        const val = e.target.value;
        setValue("name", val, { shouldValidate: true });
        setValue(
            "slug",
            val
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, ""),
            { shouldValidate: true }
        );
    };

    // IMAGE UPLOAD
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB.");
            e.target.value = "";
            return;
        }

        setSelectedImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // ADD / UPDATE CATEGORY
    const onSubmit = async (data) => {
        // Image validation manually handled since it's a file
        if (!editingId && !selectedImage) {
            toast.error("Please upload a category image.");
            return;
        }

        if (!imagePreview && !selectedImage) {
            toast.error("Please upload a category image.");
            return;
        }

        try {
            // Image provided: Send as FormData
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("slug", data.slug);
            if (data.parentId) formData.append("parentId", data.parentId);
            formData.append("status", data.status);
            formData.append("sortOrder", data.sortOrder);

            if(selectedImage){
                formData.append("image", selectedImage);
            }

            if (editingId) {
                await api.put(`/category/${editingId}`, formData);
                toast.success("Category updated successfully.");
            } else {
                await api.post("/category", formData);
                toast.success("Category added successfully.");
            }

            setModal(false);
            fetchCategories();
        } catch (error) {
            console.error("Save category error:", error);
            toast.error(
                error.response?.data?.message || "Something went wrong. Please try again."
            );
        }
    };

    // DELETE CATEGORY
    const handleDelete = async (id) => {
        const hasChildren = categories.some((item) => item.parentId === id);
        
        if (hasChildren) {
            toast.error("Please move or delete its subcategories first.");
            return;
        }

        if (!window.confirm("Are you sure you want to delete this category?")) {
            return;
        }

        try {
            await api.delete(`/category/${id}`);
            toast.success("Category deleted successfully.");
            fetchCategories();
        } catch (error) {
            console.error("Delete category error:", error);
            toast.error(error.response?.data?.message || "Failed to delete category.");
        }
    };

    // TOGGLE STATUS
    const toggleStatus = async (row) => {
        const id = row._id || row.id;
        const newStatus = row.status === "Active" ? "Inactive" : "Active";

        try {
            await api.patch(`/category/${id}`, { status: newStatus });
            toast.success("Category status updated.");
            fetchCategories();
        } catch (error) {
            console.error("Status update error:", error);
            toast.error(error.response?.data?.message || "Failed to update category status.");
        }
    };

    const getParentName = (parentId) => {
        if (!parentId) return "Main Category";
        const idToMatch = typeof parentId === 'object' ? parentId._id : parentId;
        return (
            categories.find((item) => (item._id || item.id) === idToMatch)?.name ||
            "Main Category"
        );
    };

    // SEARCH AND FILTER
    const filteredCategories = useMemo(() => {
        return categories.filter((item) => {
            const keyword = search.toLowerCase();
            return (
                item.name.toLowerCase().includes(keyword) ||
                item.slug.toLowerCase().includes(keyword) ||
                getParentName(item.parentId).toLowerCase().includes(keyword)
            );
        });
    }, [categories, search]);

    const columns = [
        {
            name: "S.No",
            selector: (row) => row.sortOrder,
            sortable: true,
            width: "85px",
        },
        {
            name: "Category Image",
            cell: (row) => (
                <img
                    src={row.image || row.imageUrl}
                    alt={row.name}
                    width="55"
                    height="55"
                    className="rounded border my-2"
                    style={{ objectFit: "cover" }}
                />
            ),
            width: "120px",
        },
        {
            name: "Category Name",
            selector: (row) => row.name,
            sortable: true,
            grow: 2,
        },
        {
            name: "Slug",
            selector: (row) => row.slug,
            sortable: true,
            grow: 2,
        },
        {
            name: "Parent Category",
            selector: (row) => getParentName(row.parentId),
            sortable: true,
            grow: 2,
        },
        {
            name: "Sort Order",
            selector: (row) => row.sortOrder,
            sortable: true,
            width: "110px",
        },
        {
            name: "Status",
            cell: (row) => (
                <Button
                    size="sm"
                    color={row.status === "Active" ? "success" : "secondary"}
                    outline
                    className="p-2 rounded-2"
                    onClick={() => toggleStatus(row)}
                >
                    {row.status}
                </Button>
            ),
            sortable: true,
            width: "115px",
        },
        {
            name: "Actions",
            cell: (row) => (
                <div className="d-flex gap-2">
                    <Button
                        color="primary"
                        className="p-2 rounded-2"
                        outline
                        size="sm"
                        onClick={() => openEditModal(row)}
                        title="Edit category"
                    >
                        <FiEdit />
                    </Button>
                    <Button
                        color="danger"
                        className="p-2 rounded-2"
                        outline
                        size="sm"
                        onClick={() => handleDelete(row._id || row.id)}
                        title="Delete category"
                    >
                        <FiTrash2 />
                    </Button>
                </div>
            ),
            width: "120px",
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
            },
        },
    };

    return (
        <AdminLayout>
            <Breadcrumb
                title="Category"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Category", href: "#" },
                ]}
            />
            <section className="py-3 py-md-4">
                <Container>
                    <Card className="border-0 shadow-sm">
                        <CardBody>
                            <Row className="align-items-center mb-3 g-3">
                                <Col md={6}>
                                    <InputGroup style={{ width: "280px" }}>
                                        <InputGroupText>
                                            <FiSearch />
                                        </InputGroupText>
                                        <Input
                                            placeholder="Search categories..."
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                        />
                                    </InputGroup>
                                </Col>

                                <Col md={6} className="text-md-end">
                                    <Button color="primary" onClick={openAddModal}>
                                        <FiPlus className="me-2" />
                                        Add Category
                                    </Button>
                                </Col>
                            </Row>

                            <DataTable
                                columns={columns}
                                data={filteredCategories}
                                customStyles={customStyles}
                                progressPending={loading}
                                pagination
                                paginationPerPage={10}
                                paginationRowsPerPageOptions={[10, 25, 50, 100]}
                                highlightOnHover
                                striped
                                responsive
                                persistTableHead
                                defaultSortFieldId={1}
                                noDataComponent={
                                    <div className="py-4 text-muted">
                                        No categories found.
                                    </div>
                                }
                            />
                        </CardBody>
                    </Card>
                </Container>
            </section>

            <Modal isOpen={modal} toggle={toggleModal} centered size="lg" backdrop="static">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <ModalHeader toggle={toggleModal}>
                        <span className="fw-bold">
                            {editingId ? "Edit Category" : "Add New Category"}
                        </span>
                    </ModalHeader>

                    <ModalBody>
                        <Row className="g-3">
                            <Col md={6}>
                                <FormGroup>
                                    <Label>
                                        Category Name <span className="text-danger">*</span>
                                    </Label>
                                    <Input
                                        invalid={!!errors.name}
                                        placeholder="Enter category name"
                                        {...reg("name")}
                                        onChange={handleNameChange} // Custom onChange to auto-gen slug
                                    />
                                    {errors.name && (
                                        <small className="text-danger">{errors.name.message}</small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label>Category Slug <span className="text-danger">*</span></Label>
                                    <Input
                                        invalid={!!errors.slug}
                                        placeholder="category-slug"
                                        {...reg("slug")}
                                    />
                                    {errors.slug && (
                                        <small className="text-danger">{errors.slug.message}</small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label>Parent Category</Label>
                                    <Input
                                        type="select"
                                        invalid={!!errors.parentId}
                                        {...reg("parentId")}
                                    >
                                        <option value="">Main Category</option>
                                        {categories
                                            .filter(
                                                (item) =>
                                                    (item._id || item.id) !== editingId &&
                                                    !item.parentId
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item._id || item.id}
                                                    value={item._id || item.id}
                                                >
                                                    {item.name}
                                                </option>
                                            ))}
                                    </Input>
                                    {errors.parentId && (
                                        <small className="text-danger">{errors.parentId.message}</small>
                                    )}
                                    <small className="text-muted d-block mt-1">
                                        Select a parent to create a subcategory.
                                    </small>
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label>Sort Order <span className="text-danger">*</span></Label>
                                    <Input
                                        type="number"
                                        min="1"
                                        invalid={!!errors.sortOrder}
                                        {...reg("sortOrder")}
                                    />
                                    {errors.sortOrder && (
                                        <small className="text-danger">{errors.sortOrder.message}</small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label>
                                        Category Image <span className="text-danger">*</span>
                                    </Label>
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                    <small className="text-muted d-block mt-1">
                                        Upload the image displayed in the homepage category section.
                                    </small>
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label>Status <span className="text-danger">*</span></Label>
                                    <Input
                                        type="select"
                                        invalid={!!errors.status}
                                        {...reg("status")}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </Input>
                                    {errors.status && (
                                        <small className="text-danger">{errors.status.message}</small>
                                    )}
                                </FormGroup>
                            </Col>

                            {imagePreview && (
                                <Col xs={12}>
                                    <Label>Image Preview</Label>
                                    <div className="position-relative mt-2" style={{ width: "fit-content" }}>
                                        <img
                                            src={imagePreview}
                                            alt="Category preview"
                                            style={{
                                                width: "150px",
                                                height: "130px",
                                                objectFit: "contain",
                                            }}
                                            className="rounded border"
                                        />
                                        <Button
                                            type="button"
                                            color="danger"
                                            size="sm"
                                            className="position-absolute top-0 end-0 m-1"
                                            onClick={() => {
                                                setImagePreview("");
                                                setSelectedImage(null);
                                            }}
                                        >
                                            <FiX />
                                        </Button>
                                    </div>
                                </Col>
                            )}
                        </Row>
                    </ModalBody>

                    <ModalFooter>
                        <Button
                            type="button"
                            color="secondary"
                            outline
                            onClick={toggleModal}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                        <Button color="primary" type="submit" disabled={isSubmitting}>
                            {isSubmitting
                                ? "Saving..."
                                : editingId
                                ? "Update Category"
                                : "Save Category"}
                        </Button>
                    </ModalFooter>
                </Form>
            </Modal>
        </AdminLayout>
    );
};

export default CategoryMaster;