
"use client";

import React, { useEffect, useState } from "react";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    CardImg,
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
    Badge,
} from "reactstrap";

import {
    FiPlus,
    FiSearch,
    FiEdit2,
    FiTrash2,
    FiImage,
    FiLink,
    FiX,
} from "react-icons/fi";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import api from "@/utils/axios";

import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

// Static products - keeping your original data
const initialProducts = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        slug: "/product/premium-wireless-headphones",
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        slug: "/product/smart-watch-series-5",
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        slug: "/product/bluetooth-speaker",
    },
    {
        id: 4,
        name: "Men's Casual Shoes",
        slug: "/product/mens-casual-shoes",
    },
];

// Zod validation
const bannerSchema = z.object({
    link: z.string().trim().min(1, "Redirect link is required"),
    status: z.enum(["Active", "Inactive"]),
});

const AdsBanners = () => {
    const [banners, setBanners] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");

    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [imageName, setImageName] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(bannerSchema),
        defaultValues: {
            link: "",
            status: "Active",
        },
    });

    // Reactstrap's Input needs `innerRef`, not `ref`
    const reg = (field, options) => {
        const { ref, ...rest } = register(field, options);
        return { ...rest, innerRef: ref };
    };

    // GET ALL BANNERS
    const fetchBanners = async () => {
        try {
            setLoading(true);

            const res = await api.get("/ad-banner");

            const responseData = res.data?.data ?? res.data;

            const bannerList = Array.isArray(responseData)
                ? responseData
                : responseData?.banners || [];

            setBanners(bannerList);
        } catch (error) {
            console.error("Fetch banners error:", error);
            toast.error(
                error.response?.data?.message || "Failed to fetch banners"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBanners();
    }, []);

    // OPEN ADD MODAL
    const openAddModal = () => {
        setEditingId(null);

        setSelectedImage(null);
        setImagePreview("");
        setImageName("");

        reset({
            link: "",
            status: "Active",
        });

        setShowModal(true);
    };

    // OPEN EDIT MODAL
    const openEditModal = (banner) => {
        setEditingId(banner._id || banner.id);

        setSelectedImage(null);

        setImagePreview(
            banner.image || banner.imageUrl || ""
        );

        setImageName("");

        reset({
            link: banner.link || "",
            status: banner.status || "Active",
        });

        setShowModal(true);
    };

    // CLOSE MODAL
    const closeModal = () => {
        setShowModal(false);
        setEditingId(null);

        setSelectedImage(null);
        setImagePreview("");
        setImageName("");

        reset({
            link: "",
            status: "Active",
        });
    };

    // IMAGE UPLOAD
    const handleImageUpload = (e) => {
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

        const previewUrl = URL.createObjectURL(file);

        setImagePreview(previewUrl);
        setImageName(file.name);
    };

    // ADD / UPDATE BANNER
    const onSubmit = async (data) => {
        try {
            // Image required for new banner.
            // For editing, existing image can remain unchanged.
            if (!editingId && !selectedImage) {
                toast.error("Please upload a banner image.");
                return;
            }

            // If existing preview was removed, require a replacement.
            if (!imagePreview && !selectedImage) {
                toast.error("Please upload a banner image.");
                return;
            }

            const formData = new FormData();

            if (selectedImage) {
                formData.append("image", selectedImage);
            }

            formData.append("link", data.link);
            formData.append("status", data.status);

            if (editingId) {
                await api.put(`/ad-banner/${editingId}`, formData);

                toast.success("Banner updated successfully.");
            } else {
                await api.post("/ad-banner", formData);

                toast.success("Banner added successfully.");
            }

            closeModal();
            fetchBanners();

        } catch (error) {
            console.error("Save banner error:", error);

            toast.error(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        }
    };

    // DELETE BANNER
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this banner?")) {
            return;
        }

        try {
            await api.delete(`/ad-banner/${id}`);

            toast.success("Banner deleted successfully.");

            fetchBanners();

        } catch (error) {
            console.error("Delete banner error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to delete banner."
            );
        }
    };

    // TOGGLE STATUS
    const toggleStatus = async (banner) => {
        const id = banner._id || banner.id;

        const newStatus =
            banner.status === "Active" ? "Inactive" : "Active";

        try {
            await api.patch(`/ad-banner/${id}`, {
                status: newStatus,
            });

            toast.success("Banner status updated successfully.");

            fetchBanners();

        } catch (error) {
            console.error("Status update error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to update banner status."
            );
        }
    };

    // SEARCH AND FILTER
    const filteredBanners = banners.filter((banner) => {
        const matchesSearch = (banner.link || "")
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            activeFilter === "All" ||
            banner.status === activeFilter;

        return matchesSearch && matchesFilter;
    });

    return (
        <AdminLayout>
            <Breadcrumb
                title="Ads Banner"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Dashboard", href: "#" },
                ]}
            />

            <section className="py-3 py-md-4">
                <Container>
                    <Row className="align-items-center mb-4">
                        <Col md={6} className="text-md-end">
                            <div className="d-flex flex-wrap justify-content-md-start gap-2">
                                {["All", "Active", "Inactive"].map(
                                    (filter) => (
                                        <Button
                                            key={filter}
                                            size="sm"
                                            color={
                                                activeFilter === filter
                                                    ? "primary"
                                                    : "secondary"
                                            }
                                            outline={activeFilter !== filter}
                                            onClick={() =>
                                                setActiveFilter(filter)
                                            }
                                        >
                                            {filter}
                                        </Button>
                                    )
                                )}
                            </div>
                        </Col>

                        <Col md={6} className="text-md-end">
                            <Button
                                color="primary"
                                onClick={openAddModal}
                            >
                                <FiPlus className="me-2" />
                                Add Banner
                            </Button>
                        </Col>
                    </Row>

                    <Row className="">
                        {loading ? (
                            <Col xs={12}>
                                <div className="text-center py-5">
                                    Loading banners...
                                </div>
                            </Col>
                        ) : filteredBanners.length > 0 ? (
                            filteredBanners.map((banner) => {
                                const id = banner._id || banner.id;

                                return (
                                    <Col
                                        xs={12}
                                        md={6}
                                        xl={4}
                                        key={id}
                                        className="mb-3"
                                    >
                                        <Card className="border-0 shadow-sm h-100 overflow-hidden">
                                            <div className="position-relative">
                                                <CardImg
                                                    top
                                                    width="100%"
                                                    src={
                                                        banner.image ||
                                                        banner.imageUrl
                                                    }
                                                    alt="Advertisement banner"
                                                    style={{
                                                        height: "190px",
                                                        objectFit: "cover",
                                                    }}
                                                />

                                                <Badge
                                                    color={
                                                        banner.status === "Active"
                                                            ? "success"
                                                            : "secondary"
                                                    }
                                                    className="position-absolute top-0 end-0 m-3"
                                                >
                                                    {banner.status}
                                                </Badge>
                                            </div>

                                            <CardBody>
                                                <div className="bg-light rounded p-3 mb-3">
                                                    <div className="d-flex align-items-center gap-2 mb-2">
                                                        <FiLink className="text-primary" />

                                                        <span className="small fw-semibold">
                                                            Redirect Link
                                                        </span>
                                                    </div>

                                                    <p className="small text-break mb-0">
                                                        {banner.link}
                                                    </p>
                                                </div>

                                                <div className="d-flex gap-2">
                                                    <Button
                                                        color="primary"
                                                        outline
                                                        size="sm"
                                                        className="flex-grow-1"
                                                        onClick={() =>
                                                            openEditModal(banner)
                                                        }
                                                    >
                                                        <FiEdit2 className="me-1" />
                                                        Edit
                                                    </Button>

                                                    <Button
                                                        color="danger"
                                                        outline
                                                        size="sm"
                                                        onClick={() =>
                                                            handleDelete(id)
                                                        }
                                                    >
                                                        <FiTrash2 />
                                                    </Button>

                                                    <Button
                                                        color={
                                                            banner.status === "Active"
                                                                ? "secondary"
                                                                : "success"
                                                        }
                                                        outline
                                                        size="sm"
                                                        onClick={() =>
                                                            toggleStatus(banner)
                                                        }
                                                    >
                                                        {banner.status === "Active"
                                                            ? "Off"
                                                            : "On"}
                                                    </Button>
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                );
                            })
                        ) : (
                            <Col xs={12}>
                                <Card className="border-0 shadow-sm">
                                    <CardBody className="text-center py-5">
                                        <FiImage
                                            size={40}
                                            className="text-muted mb-3"
                                        />

                                        <h6 className="fw-bold">
                                            No banners found
                                        </h6>

                                        <p className="text-muted mb-3">
                                            Upload an image to create your first
                                            banner.
                                        </p>

                                        <Button
                                            color="primary"
                                            onClick={openAddModal}
                                        >
                                            <FiPlus className="me-2" />
                                            Add Banner
                                        </Button>
                                    </CardBody>
                                </Card>
                            </Col>
                        )}
                    </Row>

                    <Modal
                        isOpen={showModal}
                        toggle={closeModal}
                        centered
                        size="lg"
                        backdrop="static"
                    >
                        <Form onSubmit={handleSubmit(onSubmit)}>
                            <ModalHeader toggle={closeModal}>
                                <span className="fw-bold">
                                    {editingId ? "Edit Banner" : "Add Banner"}
                                </span>
                            </ModalHeader>

                            <ModalBody>
                                <Row className="g-3">
                                    <Col md={12}>
                                        <FormGroup>
                                            <Label>
                                                Upload Banner Image{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </Label>

                                            <Input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                            />

                                            <small className="text-muted">
                                                Select your advertisement banner
                                                image.
                                            </small>
                                        </FormGroup>

                                        {imagePreview && (
                                            <div className="position-relative mt-3">
                                                <img
                                                    src={imagePreview}
                                                    alt="Banner preview"
                                                    className="img-fluid rounded border w-100"
                                                    style={{
                                                        maxHeight: "250px",
                                                        objectFit: "contain",
                                                    }}
                                                />

                                                <Button
                                                    type="button"
                                                    color="danger"
                                                    size="sm"
                                                    className="position-absolute top-0 end-0 m-2"
                                                    onClick={() => {
                                                        setSelectedImage(null);
                                                        setImagePreview("");
                                                        setImageName("");
                                                    }}
                                                >
                                                    <FiX />
                                                </Button>

                                                {imageName && (
                                                    <p className="small text-muted mt-2 mb-0">
                                                        {imageName}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </Col>

                                    <Col md={12}>
                                        <FormGroup>
                                            <Label>
                                                Select Product / Page{" "}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </Label>

                                            <Input
                                                type="select"
                                                value={watch("link")}
                                                onChange={(e) =>
                                                    setValue(
                                                        "link",
                                                        e.target.value,
                                                        {
                                                            shouldValidate: true,
                                                        }
                                                    )
                                                }
                                            >
                                                <option value="">
                                                    Choose product or page
                                                </option>

                                                {initialProducts.map((product) => (
                                                    <option
                                                        key={product.id}
                                                        value={product.slug}
                                                    >
                                                        {product.name}
                                                    </option>
                                                ))}
                                            </Input>
                                        </FormGroup>
                                    </Col>

                                    <Col md={12}>
                                        <FormGroup>
                                            <Label>
                                                Custom Redirect Link
                                            </Label>

                                            <InputGroup>
                                                <InputGroupText>
                                                    <FiLink />
                                                </InputGroupText>

                                                <Input
                                                    type="text"
                                                    placeholder="/product/product-name"
                                                    invalid={!!errors.link}
                                                    {...reg("link")}
                                                />
                                            </InputGroup>

                                            {errors.link && (
                                                <small className="text-danger">
                                                    {errors.link.message}
                                                </small>
                                            )}
                                        </FormGroup>
                                    </Col>

                                    <Col md={12}>
                                        <FormGroup>
                                            <Label>Status</Label>

                                            <Input
                                                type="select"
                                                {...reg("status")}
                                            >
                                                <option value="Active">
                                                    Active
                                                </option>

                                                <option value="Inactive">
                                                    Inactive
                                                </option>
                                            </Input>
                                        </FormGroup>
                                    </Col>
                                </Row>
                            </ModalBody>

                            <ModalFooter>
                                <Button
                                    type="button"
                                    color="secondary"
                                    outline
                                    onClick={closeModal}
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    color="primary"
                                    type="submit"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Banner"
                                            : "Save Banner"}
                                </Button>
                            </ModalFooter>
                        </Form>
                    </Modal>
                </Container>
            </section>
        </AdminLayout>
    );
};

export default AdsBanners;
