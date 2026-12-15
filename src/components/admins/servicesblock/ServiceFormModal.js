
"use client";

import { useEffect, useState } from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Row,
    Col,
} from "reactstrap";

import { FiPlus, FiTrash2, FiX } from "react-icons/fi";
import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

// ========================================
// ZOD VALIDATION
// ========================================

const serviceSchema = z.object({
    serviceNumber: z.string().optional(),
    title: z.string().trim().min(1, "Service title is required"),
    slug: z.string().trim().min(1, "Slug is required"),
    shortDescription: z.string().trim().min(1, "Short description is required"),
    description: z.string().trim().min(1, "Full description is required"),
    icon: z.string().trim().min(1, "Icon is required"),
    status: z.enum(["Active", "Inactive"]),
    features: z.array(
        z.object({
            value: z.string().trim().min(1, "Feature cannot be empty"),
        })
    ).min(1, "Please add at least one feature"),
});

const defaultValues = {
    serviceNumber: "",
    title: "",
    slug: "",
    shortDescription: "",
    description: "",
    icon: "",
    status: "Active",
    features: [{ value: "" }],
};

const ServiceFormModal = ({ isOpen, toggle, service, onSave }) => {

    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch,
        control,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(serviceSchema),
        defaultValues,
    });

    // Reactstrap's Input needs `innerRef`, not `ref`
    const reg = (field, options) => {
        const { ref, ...rest } = register(field, options);
        return { ...rest, innerRef: ref };
    };

    const { fields, append, remove } = useFieldArray({
        control,
        name: "features",
    });

    const titleValue = watch("title");

    // ========================================
    // EDIT / ADD INITIALIZATION
    // ========================================

    useEffect(() => {
        if (isOpen) {
            setSelectedImage(null);

            if (service) {
                reset({
                    serviceNumber: service.serviceNumber || "",
                    title: service.title || "",
                    slug: service.slug || "",
                    shortDescription: service.shortDescription || "",
                    description: service.description || "",
                    icon: service.icon || "",
                    status: service.status || "Active",
                    features:
                        service.features?.length > 0
                            ? service.features.map((feature) => ({
                                value: feature,
                            }))
                            : [{ value: "" }],
                });

                setImagePreview(
                    service.image || service.imageUrl || ""
                );
            } else {
                reset(defaultValues);
                setImagePreview("");
            }
        }
    }, [isOpen, service, reset]);

    // ========================================
    // AUTO SLUG GENERATION
    // ========================================

    const handleTitleChange = (e) => {
        const value = e.target.value;

        setValue("title", value, {
            shouldValidate: true,
        });

        setValue(
            "slug",
            value
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, ""),
            {
                shouldValidate: true,
            }
        );
    };

    // ========================================
    // IMAGE UPLOAD
    // ========================================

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

    const removeImage = () => {
        setSelectedImage(null);
        setImagePreview("");

        const fileInput = document.getElementById("service-image");

        if (fileInput) {
            fileInput.value = "";
        }
    };

    // ========================================
    // ADD FEATURE
    // ========================================

    const addFeature = () => {
        append({ value: "" });
    };

    // ========================================
    // SUBMIT
    // ========================================

    const onSubmit = async (data) => {
      try {
          const cleanedData = {
              ...data,
              features: data.features.map((feature) =>
                  feature.value.trim()
              ),
              image: selectedImage,
          };

          await onSave(cleanedData);

      } catch (error) {
          console.error("Service form error:", error);
      }
  };

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            size="lg"
            centered
            scrollable
            backdrop="static"
        >
            <PerfectScrollbar
                options={{
                    suppressScrollX: true,
                    suppressScrollY: false,
                    wheelPropagation: false,
                }}
            >
                <Form onSubmit={handleSubmit(onSubmit)}>

                    <ModalHeader toggle={toggle}>
                        {service ? "Edit Service" : "Add New Service"}
                    </ModalHeader>

                    <ModalBody>

                        <h6 className="fw-bold mb-3">
                            General Information
                        </h6>

                        <Row>

                            <Col md={4}>
                                <FormGroup>
                                    <Label>Service Number</Label>

                                    <Input
                                        {...reg("serviceNumber")}
                                        placeholder="e.g. 01"
                                        invalid={!!errors.serviceNumber}
                                    />
                                </FormGroup>
                            </Col>

                            <Col md={8}>
                                <FormGroup>
                                    <Label>
                                        Service Title *
                                    </Label>

                                    <Input
                                        value={titleValue || ""}
                                        onChange={handleTitleChange}
                                        placeholder="Enter service title"
                                        invalid={!!errors.title}
                                    />

                                    {errors.title && (
                                        <small className="text-danger">
                                            {errors.title.message}
                                        </small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={12}>
                                <FormGroup>
                                    <Label>Slug *</Label>

                                    <Input
                                        {...reg("slug")}
                                        placeholder="service-url-slug"
                                        invalid={!!errors.slug}
                                    />

                                    {errors.slug && (
                                        <small className="text-danger">
                                            {errors.slug.message}
                                        </small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={12}>
                                <FormGroup>
                                    <Label>
                                        Short Description *
                                    </Label>

                                    <Input
                                        type="textarea"
                                        rows="2"
                                        {...reg("shortDescription")}
                                        placeholder="Enter short service description"
                                        invalid={!!errors.shortDescription}
                                    />

                                    {errors.shortDescription && (
                                        <small className="text-danger">
                                            {errors.shortDescription.message}
                                        </small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={12}>
                                <FormGroup>
                                    <Label>
                                        Full Description *
                                    </Label>

                                    <Input
                                        type="textarea"
                                        rows="4"
                                        {...reg("description")}
                                        placeholder="Enter complete service description"
                                        invalid={!!errors.description}
                                    />

                                    {errors.description && (
                                        <small className="text-danger">
                                            {errors.description.message}
                                        </small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label>Icon / SVG Class *</Label>

                                    <Input
                                        {...reg("icon")}
                                        placeholder="e.g. cloud, support, network"
                                        invalid={!!errors.icon}
                                    />

                                    {errors.icon && (
                                        <small className="text-danger">
                                            {errors.icon.message}
                                        </small>
                                    )}
                                </FormGroup>
                            </Col>

                            <Col md={6}>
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

                            {/* IMAGE UPLOAD */}

                            <Col md={12}>
                                <FormGroup>
                                    <Label>Service Image (Optional)</Label>

                                    <Input
                                        id="service-image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />

                                    <small className="text-muted d-block mt-1">
                                        Upload a service image (Maximum 5MB).
                                    </small>
                                </FormGroup>
                            </Col>

                            {imagePreview && (
                                <Col xs={12}>
                                    <Label>Image Preview</Label>

                                    <div
                                        className="position-relative mt-2"
                                        style={{ width: "fit-content" }}
                                    >
                                        <img
                                            src={imagePreview}
                                            alt="Service preview"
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
                                            onClick={removeImage}
                                        >
                                            <FiX />
                                        </Button>
                                    </div>
                                </Col>
                            )}

                        </Row>

                        <hr />

                        {/* SERVICE FEATURES */}

                        <div className="d-flex justify-content-between align-items-center mb-3">

                            <div>
                                <h6 className="fw-bold mb-1">
                                    Service Features
                                </h6>

                                <small className="text-muted">
                                    Add the features displayed under this service.
                                </small>
                            </div>

                            <Button
                                color="primary"
                                size="sm"
                                type="button"
                                onClick={addFeature}
                            >
                                <FiPlus className="me-1" />
                                Add Feature
                            </Button>

                        </div>

                        {fields.map((field, index) => (
                            <Row
                                className="align-items-center mb-2"
                                key={field.id}
                            >
                                <Col>
                                    <Input
                                        {...reg(`features.${index}.value`)}
                                        placeholder={`Feature ${index + 1}`}
                                        invalid={
                                            !!errors.features?.[index]?.value
                                        }
                                    />

                                    {errors.features?.[index]?.value && (
                                        <small className="text-danger">
                                            {errors.features[index].value.message}
                                        </small>
                                    )}
                                </Col>

                                <Col xs="auto">
                                    <Button
                                        color="danger"
                                        outline
                                        type="button"
                                        onClick={() => remove(index)}
                                        disabled={fields.length === 1}
                                    >
                                        <FiTrash2 />
                                    </Button>
                                </Col>
                            </Row>
                        ))}

                        {errors.features?.root && (
                            <small className="text-danger">
                                {errors.features.root.message}
                            </small>
                        )}

                        {errors.features?.message && (
                            <small className="text-danger">
                                {errors.features.message}
                            </small>
                        )}

                    </ModalBody>

                    <ModalFooter>

                        <Button
                            color="secondary"
                            outline
                            type="button"
                            onClick={toggle}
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
                                : service
                                ? "Update Service"
                                : "Save Service"}
                        </Button>

                    </ModalFooter>

                </Form>
            </PerfectScrollbar>
        </Modal>
    );
};

export default ServiceFormModal;
