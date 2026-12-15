
"use client";

import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";
import { useEffect, useRef, useState } from "react";

import {
    Badge,
    Button,
    Card,
    CardBody,
    CardHeader,
    Form,
    FormGroup,
    Input,
    Label,
    Spinner,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
} from "reactstrap";

import {
    FiImage,
    FiPlus,
    FiSave,
    FiUploadCloud,
    FiTrash2,
    FiX,
} from "react-icons/fi";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import api from "@/utils/axios";

// ------------------------------------
// ZOD VALIDATION
// ------------------------------------

const slideSchema = z.object({
    label: z.string()
        .trim()
        .min(1, "Small label is required")
        .max(20, "Label cannot exceed 20 characters"),

    headline: z.string()
        .trim()
        .min(1, "Headline is required")
        .max(50, "Headline cannot exceed 50 characters"),

    subtext: z.string()
        .trim()
        .min(1, "Sub text is required")
        .max(150, "Sub text cannot exceed 150 characters"),
});

const emptySlide = {
    label: "",
    headline: "",
    subtext: "",
};

// ------------------------------------
// NORMALIZE API RESPONSE
// ------------------------------------

const normalizeSlide = (slide) => ({
    id: slide._id || slide.id,
    label: slide.label || "",
    headline: slide.headline || "",
    subtext: slide.subtext || "",
    image: slide.image || slide.imageUrl || "",
    imageFile: null,
});

// ------------------------------------
// INDIVIDUAL SLIDE EDITOR
// ------------------------------------

const HeroSlideEditor = ({
    slide,
    index,
    onSave,
    onImageChange,
    onDelete,
    isSaving,
    isSaved,
    hasError,
}) => {
    const fileRef = useRef(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(slideSchema),
        defaultValues: {
            label: slide.label,
            headline: slide.headline,
            subtext: slide.subtext,
        },
    });

    const submitSlide = (data) => {
        onSave(slide, data);
    };

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image file.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB.");
            event.target.value = "";
            return;
        }

        onImageChange(slide.id, file);
        event.target.value = "";
    };

    return (
        <Card className="border rounded-4 shadow-sm overflow-hidden">
            <CardHeader className="bg-white border-bottom p-3 p-lg-4">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div>
                        <h6 className="fw-bold text-dark mb-1">
                            Slide {index + 1}
                        </h6>

                        <small className="text-secondary">
                            {slide.image
                                ? "Custom image selected"
                                : "No custom image selected"}
                        </small>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <Button
                            color="primary"
                            className="rounded-3 px-3 d-flex align-items-center gap-2"
                            onClick={handleSubmit(submitSlide)}
                            disabled={isSaving}
                        >
                            {isSaving ? (
                                <Spinner size="sm" />
                            ) : (
                                <FiSave size={16} />
                            )}

                            {isSaving ? "Saving..." : "Save Slide"}
                        </Button>

                        <Button
                            type="button"
                            color="light"
                            className="border rounded-3 text-danger"
                            aria-label={`Delete slide ${index + 1}`}
                            onClick={() => onDelete(slide)}
                        >
                            <FiTrash2 size={17} />
                        </Button>
                    </div>
                </div>
            </CardHeader>

            <CardBody className="p-3 p-lg-4">
                <Form onSubmit={handleSubmit(submitSlide)}>
                    <div className="row g-4 align-items-start">
                        <div className="col-12 col-lg-5">
                            <div className="border rounded-4 bg-light overflow-hidden">
                                <div className="ratio ratio-16x9">
                                    {slide.image ? (
                                        <img
                                            src={slide.image}
                                            alt={`Slide ${index + 1} preview`}
                                            className="w-100 h-100 object-fit-cover"
                                        />
                                    ) : (
                                        <div className="d-flex flex-column align-items-center justify-content-center text-secondary p-3">
                                            <FiImage size={38} className="mb-2" />
                                            <h6 className="fw-semibold mb-1">
                                                Slide Image Preview
                                            </h6>
                                            <small className="text-center">
                                                Upload a 16:9 banner image to preview it here.
                                            </small>
                                        </div>
                                    )}
                                </div>

                                <div className="p-3 d-flex justify-content-center">
                                    <Button
                                        type="button"
                                        color="light"
                                        outline
                                        className="rounded-3 d-flex align-items-center gap-2"
                                        onClick={() => fileRef.current?.click()}
                                    >
                                        <FiUploadCloud size={17} />
                                        Upload / Replace Image
                                    </Button>
                                </div>
                            </div>

                            <Input
                                innerRef={fileRef}
                                type="file"
                                accept="image/*"
                                className="d-none"
                                onChange={handleFileChange}
                            />

                            <div className="d-flex justify-content-between flex-wrap gap-2 mt-2">
                                <small className="text-secondary">
                                    Recommended: 16:9 ratio
                                </small>
                                <small className="text-secondary">
                                    JPG, PNG, WEBP · Max 5MB
                                </small>
                            </div>
                        </div>

                        <div className="col-12 col-lg-7">
                            <FormGroup className="mb-3">
                                <div className="d-flex justify-content-between mb-2">
                                    <Label className="fw-semibold small mb-0">
                                        Small Label (Eyebrow)
                                    </Label>
                                    <small className="text-secondary">
                                        {slide.label.length}/20
                                    </small>
                                </div>

                                <Input
                                    {...register("label")}
                                    maxLength={20}
                                    placeholder="e.g. Cloud & Cybersecurity"
                                    className="rounded-3 py-2"
                                    invalid={!!errors.label}
                                />

                                {errors.label && (
                                    <small className="text-danger">
                                        {errors.label.message}
                                    </small>
                                )}
                            </FormGroup>

                            <FormGroup className="mb-3">
                                <div className="d-flex justify-content-between mb-2">
                                    <Label className="fw-semibold small mb-0">
                                        Headline
                                    </Label>
                                    <small className="text-secondary">
                                        {slide.headline.length}/50
                                    </small>
                                </div>

                                <Input
                                    {...register("headline")}
                                    maxLength={50}
                                    placeholder="Enter your slide headline"
                                    className="rounded-3 py-2"
                                    invalid={!!errors.headline}
                                />

                                {errors.headline && (
                                    <small className="text-danger">
                                        {errors.headline.message}
                                    </small>
                                )}
                            </FormGroup>

                            <FormGroup className="mb-0">
                                <div className="d-flex justify-content-between mb-2">
                                    <Label className="fw-semibold small mb-0">
                                        Sub Text
                                    </Label>
                                    <small className="text-secondary">
                                        {slide.subtext.length}/150
                                    </small>
                                </div>

                                <Input
                                    type="textarea"
                                    rows="3"
                                    {...register("subtext")}
                                    maxLength={150}
                                    placeholder="Write a short supporting description..."
                                    className="rounded-3"
                                    invalid={!!errors.subtext}
                                />

                                {errors.subtext && (
                                    <small className="text-danger">
                                        {errors.subtext.message}
                                    </small>
                                )}
                            </FormGroup>

                            {hasError && (
                                <div className="text-danger small mt-3">
                                    Unable to save this slide. Please try again.
                                </div>
                            )}

                            {isSaved && (
                                <div className="text-success small mt-3">
                                    Slide saved successfully.
                                </div>
                            )}
                        </div>
                    </div>
                </Form>
            </CardBody>
        </Card>
    );
};

// ------------------------------------
// MAIN COMPONENT
// ------------------------------------

const HeroSlidesPage = ({ initialSlides = [] }) => {
    const [slides, setSlides] = useState(
        initialSlides.map(normalizeSlide)
    );

    const [loading, setLoading] = useState(false);
    const [savingIds, setSavingIds] = useState([]);
    const [savedIds, setSavedIds] = useState([]);
    const [errorIds, setErrorIds] = useState([]);

    const [addModal, setAddModal] = useState(false);
    const [addLoading, setAddLoading] = useState(false);
    const [newImage, setNewImage] = useState(null);
    const [newImagePreview, setNewImagePreview] = useState("");

    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteSlideData, setDeleteSlideData] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const addImageRef = useRef(null);

    const {
        register: registerAdd,
        handleSubmit: handleAddSubmit,
        reset: resetAdd,
        formState: { errors: addErrors },
    } = useForm({
        resolver: zodResolver(slideSchema),
        defaultValues: emptySlide,
    });

    // REACTSTRAP INPUT REF
    const addReg = (field) => {
        const { ref, ...rest } = registerAdd(field);
        return { ...rest, innerRef: ref };
    };

    // FETCH HERO SLIDES
    const fetchSlides = async () => {
        try {
            setLoading(true);

            const res = await api.get("/hero-slide");

            const responseData = res.data?.data ?? res.data;

            const slideList = Array.isArray(responseData)
                ? responseData
                : responseData?.slides || [];

            setSlides(slideList.map(normalizeSlide));
        } catch (error) {
            console.error("Fetch hero slides error:", error);
            toast.error(
                error.response?.data?.message || "Failed to fetch hero slides."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSlides();
    }, []);

    // ADD MODAL
    const openAddModal = () => {
        resetAdd(emptySlide);
        setNewImage(null);
        setNewImagePreview("");
        setAddModal(true);
    };

    const closeAddModal = () => {
        if (addLoading) return;

        if (newImagePreview.startsWith("blob:")) {
            URL.revokeObjectURL(newImagePreview);
        }

        resetAdd(emptySlide);
        setNewImage(null);
        setNewImagePreview("");
        setAddModal(false);
    };

    // IMAGE VALIDATION
    const validateImage = (file) => {
        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image file.");
            return false;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB.");
            return false;
        }

        return true;
    };

    const handleNewImage = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!validateImage(file)) {
            event.target.value = "";
            return;
        }

        if (newImagePreview.startsWith("blob:")) {
            URL.revokeObjectURL(newImagePreview);
        }

        setNewImage(file);
        setNewImagePreview(URL.createObjectURL(file));
        event.target.value = "";
    };

    // CREATE SLIDE
    const addSlide = async (data) => {
        if (!newImage) {
            toast.error("Please upload a hero slide image.");
            return;
        }

        try {
            setAddLoading(true);

            const formData = new FormData();
            formData.append("label", data.label);
            formData.append("headline", data.headline);
            formData.append("subtext", data.subtext);
            formData.append("image", newImage);

            await api.post("/hero-slide", formData);

            toast.success("Hero slide added successfully.");

            closeAddModal();
            await fetchSlides();
        } catch (error) {
            console.error("Add hero slide error:", error);
            toast.error(
                error.response?.data?.message || "Failed to add hero slide."
            );
        } finally {
            setAddLoading(false);
        }
    };

    // IMAGE CHANGE FOR EXISTING SLIDE
    const handleSlideImageChange = (id, file) => {
        setSlides((current) =>
            current.map((slide) => {
                if (slide.id !== id) return slide;

                if (slide.image?.startsWith("blob:")) {
                    URL.revokeObjectURL(slide.image);
                }

                return {
                    ...slide,
                    image: URL.createObjectURL(file),
                    imageFile: file,
                };
            })
        );

        setSavedIds((current) => current.filter((item) => item !== id));
        setErrorIds((current) => current.filter((item) => item !== id));
    };

    // UPDATE SLIDE
    const saveSlide = async (slide, data) => {
        if (!slide.image && !slide.imageFile) {
            toast.error("Please upload a hero slide image.");
            return;
        }

        try {
            setSavingIds((current) => [...current, slide.id]);
            setErrorIds((current) => current.filter((id) => id !== slide.id));
            setSavedIds((current) => current.filter((id) => id !== slide.id));

            let response;

            if (slide.imageFile) {
                const formData = new FormData();
                formData.append("label", data.label);
                formData.append("headline", data.headline);
                formData.append("subtext", data.subtext);
                formData.append("image", slide.imageFile);

                response = await api.put(
                    `/hero-slide/${slide.id}`,
                    formData
                );
            } else {
                // No new image selected: send regular JSON
                response = await api.put(`/hero-slide/${slide.id}`, {
                    label: data.label,
                    headline: data.headline,
                    subtext: data.subtext,
                });
            }

            toast.success("Hero slide updated successfully.");

            const updatedData =
                response.data?.data?.slide ||
                response.data?.data ||
                response.data?.slide ||
                null;

            setSlides((current) =>
                current.map((item) =>
                    item.id === slide.id
                        ? {
                            ...item,
                            ...data,
                            image:
                                updatedData?.image ||
                                updatedData?.imageUrl ||
                                item.image,
                            imageFile: null,
                        }
                        : item
                )
            );

            setSavedIds((current) => [...current, slide.id]);
        } catch (error) {
            console.error("Update hero slide error:", error);

            setErrorIds((current) => [...current, slide.id]);

            toast.error(
                error.response?.data?.message || "Failed to update hero slide."
            );
        } finally {
            setSavingIds((current) =>
                current.filter((id) => id !== slide.id)
            );
        }
    };

    // OPEN DELETE CONFIRMATION
    const openDeleteModal = (slide) => {
        setDeleteSlideData(slide);
        setDeleteModal(true);
    };

    // DELETE SLIDE
    const deleteSlide = async () => {
        if (!deleteSlideData || deleteLoading) return;

        try {
            setDeleteLoading(true);

            await api.delete(`/hero-slide/${deleteSlideData.id}`);

            if (deleteSlideData.image?.startsWith("blob:")) {
                URL.revokeObjectURL(deleteSlideData.image);
            }

            setSlides((current) =>
                current.filter((item) => item.id !== deleteSlideData.id)
            );

            setSavedIds((current) =>
                current.filter((id) => id !== deleteSlideData.id)
            );

            setErrorIds((current) =>
                current.filter((id) => id !== deleteSlideData.id)
            );

            toast.success("Hero slide deleted successfully.");

            setDeleteModal(false);
            setDeleteSlideData(null);
        } catch (error) {
            console.error("Delete hero slide error:", error);

            toast.error(
                error.response?.data?.message || "Failed to delete hero slide."
            );
        } finally {
            setDeleteLoading(false);
        }
    };

    return (
        <AdminLayout>
            <Breadcrumb
                title="Hero Slides"
                items={[
                    { label: "Home", href: "/admin" },
                    { label: "Hero Slides", href: "#" },
                ]}
            />

            <section className="py-4">
                <div className="container">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                        <div>
                            <div className="d-flex align-items-center gap-2 mb-2">
                                <Badge color="dark" className="rounded-pill px-3 py-2">
                                    {slides.length} Slides
                                </Badge>
                            </div>

                            <p className="text-dark small mb-0">
                                Manage the images and content displayed in your website hero slider.
                            </p>
                        </div>

                        <Button
                            color="primary"
                            className="rounded-3 px-3 py-2 d-flex align-items-center gap-2"
                            onClick={openAddModal}
                        >
                            <FiPlus size={17} />
                            Add Slide
                        </Button>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <Spinner color="primary" />
                            <p className="text-secondary mt-2 mb-0">
                                Loading hero slides...
                            </p>
                        </div>
                    ) : (
                        <div className="d-flex flex-column gap-4">
                            {slides.map((slide, index) => (
                                <HeroSlideEditor
                                    key={slide.id}
                                    slide={slide}
                                    index={index}
                                    onSave={saveSlide}
                                    onImageChange={handleSlideImageChange}
                                    onDelete={openDeleteModal}
                                    isSaving={savingIds.includes(slide.id)}
                                    isSaved={savedIds.includes(slide.id)}
                                    hasError={errorIds.includes(slide.id)}
                                />
                            ))}
                        </div>
                    )}

                    {!loading && slides.length === 0 && (
                        <Card className="border rounded-4 text-center p-5">
                            <CardBody>
                                <FiImage
                                    size={40}
                                    className="text-secondary mb-3"
                                />

                                <h5 className="fw-bold">
                                    No Hero Slides Yet
                                </h5>

                                <p className="text-secondary small mb-3">
                                    Add your first slide to get started.
                                </p>

                                <Button
                                    color="primary"
                                    className="rounded-3 px-4"
                                    onClick={openAddModal}
                                >
                                    <FiPlus className="me-2" />
                                    Add Your First Slide
                                </Button>
                            </CardBody>
                        </Card>
                    )}
                </div>
            </section>

            {/* ADD SLIDE MODAL */}

            <Modal
                isOpen={addModal}
                toggle={closeAddModal}
                centered
                size="xl"
                backdrop="static"
            >
                <Form onSubmit={handleAddSubmit(addSlide)}>
                    <ModalHeader toggle={closeAddModal}>
                        <div>
                            <h5 className="fw-bold mb-1">
                                Add New Hero Slide
                            </h5>
                            <small className="text-secondary fw-normal">
                                Add a new banner image and slide content.
                            </small>
                        </div>
                    </ModalHeader>

                    <ModalBody>
                        <div className="row g-4">
                            <div className="col-12 col-md-5">
                                <div className="border rounded-4 bg-light overflow-hidden">
                                    <div className="ratio ratio-16x9">
                                        {newImagePreview ? (
                                            <img
                                                src={newImagePreview}
                                                alt="New slide preview"
                                                className="w-100 h-100 object-fit-cover"
                                            />
                                        ) : (
                                            <div className="d-flex flex-column align-items-center justify-content-center text-secondary p-3">
                                                <FiImage size={35} className="mb-2" />
                                                <span className="fw-semibold">
                                                    Image Preview
                                                </span>
                                                <small className="text-center">
                                                    Upload your banner image.
                                                </small>
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-3">
                                        <Button
                                            type="button"
                                            color="light"
                                            outline
                                            block
                                            className="rounded-3"
                                            onClick={() => addImageRef.current?.click()}
                                        >
                                            <FiUploadCloud className="me-2" />
                                            Upload Image
                                        </Button>
                                    </div>
                                </div>

                                <Input
                                    innerRef={addImageRef}
                                    type="file"
                                    accept="image/*"
                                    className="d-none"
                                    onChange={handleNewImage}
                                />

                                <small className="text-secondary d-block mt-2">
                                    Recommended ratio: 16:9 · Maximum size: 5MB
                                </small>
                            </div>

                            <div className="col-12 col-md-7">
                                <FormGroup className="mb-3">
                                    <div className="d-flex justify-content-between mb-2">
                                        <Label className="fw-semibold small mb-0">
                                            Small Label
                                        </Label>
                                        <small className="text-secondary">
                                            Maximum 20 characters
                                        </small>
                                    </div>

                                    <Input
                                        {...addReg("label")}
                                        maxLength={20}
                                        placeholder="Cloud & Cybersecurity"
                                        className="rounded-3"
                                        invalid={!!addErrors.label}
                                    />

                                    {addErrors.label && (
                                        <small className="text-danger">
                                            {addErrors.label.message}
                                        </small>
                                    )}
                                </FormGroup>

                                <FormGroup className="mb-3">
                                    <Label className="fw-semibold small mb-2">
                                        Headline
                                    </Label>

                                    <Input
                                        {...addReg("headline")}
                                        maxLength={50}
                                        placeholder="Enter slide headline"
                                        className="rounded-3"
                                        invalid={!!addErrors.headline}
                                    />

                                    {addErrors.headline && (
                                        <small className="text-danger">
                                            {addErrors.headline.message}
                                        </small>
                                    )}
                                </FormGroup>

                                <FormGroup className="mb-0">
                                    <Label className="fw-semibold small mb-2">
                                        Sub Text
                                    </Label>

                                    <Input
                                        type="textarea"
                                        rows="3"
                                        {...addReg("subtext")}
                                        maxLength={150}
                                        placeholder="Write a short description..."
                                        className="rounded-3"
                                        invalid={!!addErrors.subtext}
                                    />

                                    {addErrors.subtext && (
                                        <small className="text-danger">
                                            {addErrors.subtext.message}
                                        </small>
                                    )}
                                </FormGroup>
                            </div>
                        </div>
                    </ModalBody>

                    <ModalFooter>
                        <Button
                            type="button"
                            color="light"
                            className="rounded-3"
                            onClick={closeAddModal}
                            disabled={addLoading}
                        >
                            <FiX className="me-1" />
                            Cancel
                        </Button>

                        <Button
                            color="primary"
                            className="rounded-3 px-4"
                            type="submit"
                            disabled={addLoading}
                        >
                            {addLoading ? (
                                <>
                                    <Spinner size="sm" className="me-2" />
                                    Adding...
                                </>
                            ) : (
                                <>
                                    <FiPlus className="me-2" />
                                    Add Slide
                                </>
                            )}
                        </Button>
                    </ModalFooter>
                </Form>
            </Modal>

            {/* DELETE CONFIRMATION MODAL */}

            <Modal
                isOpen={deleteModal}
                toggle={() => {
                    if (!deleteLoading) {
                        setDeleteModal(false);
                        setDeleteSlideData(null);
                    }
                }}
                centered
                backdrop="static"
            >
                <ModalHeader
                    toggle={() => {
                        if (!deleteLoading) {
                            setDeleteModal(false);
                            setDeleteSlideData(null);
                        }
                    }}
                >
                    Confirm Delete
                </ModalHeader>

                <ModalBody>
                    Are you sure you want to delete this hero slide? This action cannot be undone.
                </ModalBody>

                <ModalFooter>
                    <Button
                        color="secondary"
                        outline
                        onClick={() => {
                            setDeleteModal(false);
                            setDeleteSlideData(null);
                        }}
                        disabled={deleteLoading}
                    >
                        Cancel
                    </Button>

                    <Button
                        color="danger"
                        onClick={deleteSlide}
                        disabled={deleteLoading}
                    >
                        {deleteLoading ? (
                            <>
                                <Spinner size="sm" className="me-2" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <FiTrash2 className="me-2" />
                                Delete Slide
                            </>
                        )}
                    </Button>
                </ModalFooter>
            </Modal>
        </AdminLayout>
    );
};

export default HeroSlidesPage;
