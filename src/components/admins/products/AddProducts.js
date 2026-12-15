"use client";

import React, { useEffect, useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  InputGroup,
  Button,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  Spinner,
} from "reactstrap";

import PerfectScrollbar from "react-perfect-scrollbar";
import "react-perfect-scrollbar/dist/css/styles.css";

import { FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { z } from "zod";

const emptyProduct = {
  name: "",
  slug: "",
  sku: "",
  brand: "",
  category: "",
  shortDescription: "",
  condition: "NEW",
  reference: "",
  oemReference: "",
  price: 0,
  availability: "",
  leadTime: "",
  shipping: "",
  warranty: "",
  productImages: [],
  thumbnails: [],
  specifications: [],
  factorySealed: true,
  sealedDescription: [
    "Factory-sealed, unopened box",
    "Full manufacturer warranty",
    "Original accessories included",
    "Worldwide shipping",
  ],
  additionalInformation: "",
  keyFeatures: [],
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: "",
    canonicalUrl: "",
    ogTitle: "",
    ogDescription: "",
  },
  status: "Active",
};

// Zod validation
const productSchema = z.object({
  name: z.string().trim().min(1, "Please enter product name."),
  brand: z.string().trim().min(1, "Please enter brand / manufacturer."),
  productImages: z
    .array(z.any())
    .min(1, "Please upload at least one product image."),
  slug: z.string().min(1,'Please enter product slug'),
  sku: z.string().min(1,'Please enter product sku'),
  category: z.string().min(1,'Please select category'),
  shortDescription: z.string().optional(),
  condition: z.string().optional(),
  reference: z.string().optional(),
  oemReference: z.string().optional(),
  price: z.number().optional(),
  availability: z.string().optional(),
  leadTime: z.string().optional(),
  shipping: z.string().optional(),
  warranty: z.string().optional(),
  thumbnails: z.array(z.any()).min(1, "Please upload at least one product thumbnail."),
  specifications: z.array(z.any()).optional(),
  factorySealed: z.boolean().optional(),
  sealedDescription: z.array(z.string()).optional(),
  additionalInformation: z.string().optional(),
  keyFeatures: z.array(z.any()).optional(),
  seo: z.object({
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    keywords: z.string().optional(),
    canonicalUrl: z.string().optional(),
    ogTitle: z.string().optional(),
    ogDescription: z.string().optional(),
  }),
  status: z.string().optional(),
});

const generateSlug = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Convert API image formats (string or object) into a consistent format.
const normalizeImages = (images = []) => {
  if (!Array.isArray(images)) return [];

  return images
    .map((image) => {
      if (typeof image === "string") {
        return {
          url: image,
          preview: image,
          file: null,
        };
      }

      if (image instanceof File) {
        return {
          url: "",
          preview: URL.createObjectURL(image),
          file: image,
        };
      }

      const url =
        image?.url || image?.image || image?.path || image?.src || "";

      return {
        url,
        preview: image?.preview || url,
        file: image?.file || null,
      };
    })
    .filter((image) => image.preview || image.file);
};

// Build multipart/form-data.
// Nested fields are sent as JSON strings.
// New images are sent as actual File objects.
const createProductFormData = (data) => {
  const body = new FormData();

  const simpleFields = [
    "name",
    "slug",
    "sku",
    "brand",
    "category",
    "shortDescription",
    "condition",
    "reference",
    "oemReference",
    "price",
    "availability",
    "leadTime",
    "shipping",
    "warranty",
    "additionalInformation",
    "status",
  ];

  simpleFields.forEach((field) => {
    body.append(field, data[field] ?? "");
  });

  body.append("factorySealed", String(data.factorySealed));

  body.append(
    "sealedDescription",
    JSON.stringify(data.sealedDescription || [])
  );

  body.append(
    "specifications",
    JSON.stringify(data.specifications || [])
  );

  body.append("keyFeatures", JSON.stringify(data.keyFeatures || []));

  body.append("seo", JSON.stringify(data.seo || {}));

  // Existing image URLs are kept separately so the backend can retain them.
  const existingProductImages = [];
  const newProductImages = [];

  (data.productImages || []).forEach((image) => {
    if (image.file) {
      newProductImages.push(image.file);
    } else if (image.url) {
      existingProductImages.push(image.url);
    }
  });

  const existingThumbnails = [];
  const newThumbnails = [];

  (data.thumbnails || []).forEach((image) => {
    if (image.file) {
      newThumbnails.push(image.file);
    } else if (image.url) {
      existingThumbnails.push(image.url);
    }
  });

  body.append(
    "existingProductImages",
    JSON.stringify(existingProductImages)
  );

  body.append(
    "existingThumbnails",
    JSON.stringify(existingThumbnails)
  );

  newProductImages.forEach((file) => {
    body.append("productImages", file);
  });

  newThumbnails.forEach((file) => {
    body.append("thumbnails", file);
  });

  return body;
};

const AddProduct = ({ isOpen, toggle, categories, product, onSave }) => {
  const [formData, setFormData] = useState(emptyProduct);
  const [activeTab, setActiveTab] = useState("general");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const isEdit = Boolean(product?.id || product?._id);
  const productId = product?.id || product?._id;

  useEffect(() => {
    if (!isOpen) return;

    if (product) {
      setFormData({
        ...emptyProduct,
        ...product,
        price: product?.price || 0,
        category:product?.category?._id,
        productImages: normalizeImages(product.productImages),
        thumbnails: normalizeImages(product.thumbnails),
        specifications: (product.specifications || []).map((item) => ({
          ...item,
        })),
        keyFeatures: (product.keyFeatures || []).map((item) => ({
          ...item,
        })),
        sealedDescription: [
          ...(product.sealedDescription ||
            emptyProduct.sealedDescription),
        ],
        seo: {
          ...emptyProduct.seo,
          ...(product.seo || {}),
        },
      });
    } else {
      setFormData({
        ...emptyProduct,
        productImages: [],
        thumbnails: [],
        specifications: [],
        keyFeatures: [],
        sealedDescription: [...emptyProduct.sealedDescription],
        seo: { ...emptyProduct.seo },
      });
    }

    setErrors({});
    setActiveTab("general");
  }, [isOpen, product]);

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const updateSeo = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      seo: {
        ...prev.seo,
        [field]: value,
      },
    }));
  };

  const handleNameChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      name: value,
      slug: generateSlug(value),
    }));

    setErrors((prev) => ({
      ...prev,
      name: "",
    }));
  };

  const handleImageUpload = (event, field) => {
    const files = Array.from(event.target.files || []);

    const validFiles = files.filter(
      (file) =>
        file.type.startsWith("image/") &&
        file.size <= 5 * 1024 * 1024
    );

    if (validFiles.length !== files.length) {
      alert("Only image files up to 5 MB are allowed.");
    }

    const newImages = validFiles.map((file) => ({
      file,
      url: "",
      preview: URL.createObjectURL(file),
    }));

    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ...newImages],
    }));

    event.target.value = "";
  };

  const removeImage = (field, index) => {
    const image = formData[field][index];

    if (image?.file && image.preview) {
      URL.revokeObjectURL(image.preview);
    }

    updateField(
      field,
      formData[field].filter((_, i) => i !== index)
    );
  };

  const addSpecification = () => {
    updateField("specifications", [
      ...formData.specifications,
      { label: "", value: "" },
    ]);
  };

  const updateSpecification = (index, field, value) => {
    updateField(
      "specifications",
      formData.specifications.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addFeature = () => {
    updateField("keyFeatures", [
      ...formData.keyFeatures,
      { title: "", description: "" },
    ]);
  };

  const updateFeature = (index, field, value) => {
    updateField(
      "keyFeatures",
      formData.keyFeatures.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({});

    const cleanedData = {
      ...formData,
      slug: formData.slug || generateSlug(formData.name),
      specifications: formData.specifications.filter(
        (item) =>
          item.label?.trim() || item.value?.trim()
      ),
      keyFeatures: formData.keyFeatures.filter(
        (item) =>
          item.title?.trim() || item.description?.trim()
      ),
      sealedDescription: formData.sealedDescription.filter(
        (item) => item.trim()
      ),
    };

    const validation = productSchema.safeParse(cleanedData);
    console.log(validation)
    if (!validation.success) {
      const fieldErrors = {};

      validation.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);

      if (fieldErrors.name || fieldErrors.brand) {
        setActiveTab("general");
      } else if (fieldErrors.productImages) {
        setActiveTab("images");
      }

      return;
    }

    try {
      setSaving(true);

      const body = createProductFormData(cleanedData);

      await onSave(body, productId);

      // Close and clear the form after successful save.
      setFormData(emptyProduct);
      setErrors({});
    } catch (error) {
      console.error("Product submission error:", error);
      alert(error.message || "Something went wrong while saving product.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={saving ? undefined : toggle}
      centered
      size="xl"
      scrollable
    >
      <ModalHeader toggle={saving ? undefined : toggle}>
        {isEdit ? "Edit Product" : "Add New Product"}
      </ModalHeader>

      <PerfectScrollbar
        options={{
          suppressScrollX: true,
          suppressScrollY: false,
          wheelPropagation: false,
        }}
      >
        <Form onSubmit={handleSubmit}>
          <ModalBody>
            <Nav tabs className="mb-4">
              {[
                ["general", "General Information"],
                ["images", "Images"],
                ["details", "Specifications & Features"],
                ["seo", "SEO Content"],
              ].map(([key, label]) => (
                <NavItem key={key}>
                  <NavLink
                    href="#"
                    active={activeTab === key}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTab(key);
                    }}
                  >
                    {label}
                  </NavLink>
                </NavItem>
              ))}
            </Nav>

            {/* GENERAL INFORMATION */}
            {activeTab === "general" && (
              <Row className="g-3">
                <Col md={6}>
                  <FormGroup>
                    <Label>Product Name *</Label>
                    <Input
                      value={formData.name}
                      invalid={Boolean(errors.name)}
                      onChange={(e) =>
                        handleNameChange(e.target.value)
                      }
                    />
                    {errors.name && (
                      <div className="text-danger small mt-1">
                        {errors.name}
                      </div>
                    )}
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label>Product Slug</Label>
                    <Input
                      invalid={Boolean(errors.slug)}
                      value={formData.slug}
                      onChange={(e) =>
                        updateField("slug", e.target.value)
                      }
                    />
                    {errors.slug && (
                      <div className="text-danger small mt-1">
                        {errors.slug}
                      </div>
                    )}
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>SKU / Product Code</Label>
                    <Input
                      invalid={Boolean(errors.sku)}
                      value={formData.sku}
                      onChange={(e) =>
                        updateField("sku", e.target.value)
                      }
                    />
                    {errors.sku && (
                      <div className="text-danger small mt-1">
                        {errors.sku}
                      </div>
                    )}
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>Brand / Manufacturer *</Label>
                    <Input
                      value={formData.brand}
                      invalid={Boolean(errors.brand)}
                      onChange={(e) =>
                        updateField("brand", e.target.value)
                      }
                    />
                    {errors.brand && (
                      <div className="text-danger small mt-1">
                        {errors.brand}
                      </div>
                    )}
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>Category</Label>
                    <Input
                      type="select"
                      invalid={Boolean(errors.category)}
                      value={formData.category}
                      onChange={(e) =>
                        updateField("category", e.target.value)
                      }
                    >
                      <option>Please select category</option>
                      {
                        categories.map((item) => (
                            <option
                                key={item._id || item.id}
                                value={item._id || item.id}
                            >
                                {item.name}
                            </option>
                        ))
                      }
                    </Input>
                    {errors.category && (
                      <div className="text-danger small mt-1">
                        {errors.category}
                      </div>
                    )}
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>Condition</Label>
                    <Input
                      type="select"
                      value={formData.condition}
                      onChange={(e) =>
                        updateField("condition", e.target.value)
                      }
                    >
                      <option>NEW</option>
                      <option>REFURBISHED</option>
                      <option>USED</option>
                      <option>OPEN BOX</option>
                    </Input>
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>Reference</Label>
                    <Input
                      value={formData.reference}
                      onChange={(e) =>
                        updateField("reference", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>OEM / REF</Label>
                    <Input
                      value={formData.oemReference}
                      onChange={(e) =>
                        updateField("oemReference", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>Price</Label>
                    <Input
                      type="number"
                      value={formData.price}
                      onChange={(e) =>
                        updateField("price", Number(e.target.value))
                      }
                      placeholder="Price on request"
                    />
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>Availability</Label>
                    <Input
                      value={formData.availability}
                      onChange={(e) =>
                        updateField("availability", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label>Lead Time</Label>
                    <Input
                      value={formData.leadTime}
                      onChange={(e) =>
                        updateField("leadTime", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label>Shipping</Label>
                    <Input
                      value={formData.shipping}
                      onChange={(e) =>
                        updateField("shipping", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label>Warranty</Label>
                    <Input
                      value={formData.warranty}
                      onChange={(e) =>
                        updateField("warranty", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label>Status</Label>
                    <Input
                      type="select"
                      value={formData.status}
                      onChange={(e) =>
                        updateField("status", e.target.value)
                      }
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </Input>
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label>Factory Sealed</Label>
                    <Input
                      type="select"
                      value={formData.factorySealed ? "Yes" : "No"}
                      onChange={(e) =>
                        updateField(
                          "factorySealed",
                          e.target.value === "Yes"
                        )
                      }
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </Input>
                  </FormGroup>
                </Col>

                <Col xs={12}>
                  <FormGroup>
                    <Label>Short Description</Label>
                    <Input
                      type="textarea"
                      rows="3"
                      value={formData.shortDescription}
                      onChange={(e) =>
                        updateField(
                          "shortDescription",
                          e.target.value
                        )
                      }
                    />
                  </FormGroup>
                </Col>

                <Col xs={12}>
                  <FormGroup>
                    <Label>Additional Information</Label>
                    <Input
                      type="textarea"
                      rows="5"
                      value={formData.additionalInformation}
                      onChange={(e) =>
                        updateField(
                          "additionalInformation",
                          e.target.value
                        )
                      }
                    />
                  </FormGroup>
                </Col>

                <Col xs={12}>
                  <Label className="fw-semibold">
                    Factory-Sealed Details
                  </Label>

                  {formData.sealedDescription.map((item, index) => (
                    <InputGroup className="mb-2" key={index}>
                      <Input
                        value={item}
                        onChange={(e) =>
                          updateField(
                            "sealedDescription",
                            formData.sealedDescription.map((value, i) =>
                              i === index ? e.target.value : value
                            )
                          )
                        }
                      />
                      <Button
                        color="danger"
                        outline
                        type="button"
                        onClick={() =>
                          updateField(
                            "sealedDescription",
                            formData.sealedDescription.filter(
                              (_, i) => i !== index
                            )
                          )
                        }
                      >
                        <FiX />
                      </Button>
                    </InputGroup>
                  ))}

                  <Button
                    color="secondary"
                    outline
                    size="sm"
                    type="button"
                    onClick={() =>
                      updateField("sealedDescription", [
                        ...formData.sealedDescription,
                        "",
                      ])
                    }
                  >
                    <FiPlus className="me-1" />
                    Add Detail
                  </Button>
                </Col>
              </Row>
            )}

            {/* IMAGES */}
            {activeTab === "images" && (
              <Row className="g-4">
                {[
                  ["productImages", "Product Gallery Images"],
                  ["thumbnails", "Product Thumbnails"],
                ].map(([field, title]) => (
                  <Col md={6} key={field}>
                    <h6 className="fw-bold mb-3">{title}</h6>

                    <FormGroup>
                      <Input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) =>
                          handleImageUpload(e, field)
                        }
                      />
                      <small className="text-muted">
                        Image files only. Maximum 5 MB per image.
                      </small>

                      {field === "productImages" &&
                        errors.productImages && (
                          <div className="text-danger small mt-1">
                            {errors.productImages}
                          </div>
                        )}
                      {field === "thumbnails" &&
                        errors.thumbnails && (
                          <div className="text-danger small mt-1">
                            {errors.thumbnails}
                          </div>
                        )}
                    </FormGroup>

                    <Row className="g-2">
                      {formData[field].map((image, index) => (
                        <Col xs={4} key={`${field}-${index}`}>
                          <div className="position-relative border rounded p-1">
                            <img
                              src={image.preview || image.url}
                              alt={`${title} ${index + 1}`}
                              className="w-100 rounded"
                              style={{
                                height: "100px",
                                objectFit: "contain",
                              }}
                            />

                            <Button
                              color="danger"
                              size="sm"
                              className="position-absolute top-0 end-0"
                              type="button"
                              onClick={() =>
                                removeImage(field, index)
                              }
                            >
                              <FiX />
                            </Button>
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Col>
                ))}
              </Row>
            )}

            {/* SPECIFICATIONS AND FEATURES */}
            {activeTab === "details" && (
              <>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0">
                    Product Specifications
                  </h6>

                  <Button
                    color="primary"
                    outline
                    size="sm"
                    type="button"
                    onClick={addSpecification}
                  >
                    <FiPlus className="me-1" />
                    Add Specification
                  </Button>
                </div>

                {formData.specifications.map((spec, index) => (
                  <Row className="g-2 mb-2" key={index}>
                    <Col md={5}>
                      <Input
                        placeholder="Specification name"
                        value={spec.label}
                        onChange={(e) =>
                          updateSpecification(
                            index,
                            "label",
                            e.target.value
                          )
                        }
                      />
                    </Col>

                    <Col md={6}>
                      <Input
                        placeholder="Specification value"
                        value={spec.value}
                        onChange={(e) =>
                          updateSpecification(
                            index,
                            "value",
                            e.target.value
                          )
                        }
                      />
                    </Col>

                    <Col md={1}>
                      <Button
                        color="danger"
                        outline
                        type="button"
                        onClick={() =>
                          updateField(
                            "specifications",
                            formData.specifications.filter(
                              (_, i) => i !== index
                            )
                          )
                        }
                      >
                        <FiTrash2 />
                      </Button>
                    </Col>
                  </Row>
                ))}

                <hr className="my-4" />

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0">Key Features</h6>

                  <Button
                    color="primary"
                    outline
                    size="sm"
                    type="button"
                    onClick={addFeature}
                  >
                    <FiPlus className="me-1" />
                    Add Feature
                  </Button>
                </div>

                {formData.keyFeatures.map((feature, index) => (
                  <Row className="g-2 mb-2" key={index}>
                    <Col md={5}>
                      <Input
                        placeholder="Feature title"
                        value={feature.title}
                        onChange={(e) =>
                          updateFeature(
                            index,
                            "title",
                            e.target.value
                          )
                        }
                      />
                    </Col>

                    <Col md={6}>
                      <Input
                        placeholder="Feature description"
                        value={feature.description}
                        onChange={(e) =>
                          updateFeature(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                      />
                    </Col>

                    <Col md={1}>
                      <Button
                        color="danger"
                        outline
                        type="button"
                        onClick={() =>
                          updateField(
                            "keyFeatures",
                            formData.keyFeatures.filter(
                              (_, i) => i !== index
                            )
                          )
                        }
                      >
                        <FiTrash2 />
                      </Button>
                    </Col>
                  </Row>
                ))}
              </>
            )}

            {/* SEO CONTENT */}
            {activeTab === "seo" && (
              <Row className="g-3">
                <Col xs={12}>
                  <div className="bg-light rounded p-3">
                    <h6 className="fw-bold mb-1">SEO Settings</h6>
                    <p className="text-muted small mb-0">
                      Manage search engine and social sharing information.
                    </p>
                  </div>
                </Col>

                <Col xs={12}>
                  <FormGroup>
                    <Label>Meta Title</Label>
                    <Input
                      value={formData.seo.metaTitle}
                      maxLength={70}
                      onChange={(e) =>
                        updateSeo("metaTitle", e.target.value)
                      }
                      placeholder="Enter meta title"
                    />
                    <small className="text-muted">
                      {formData.seo.metaTitle.length}/70 characters
                    </small>
                  </FormGroup>
                </Col>

                <Col xs={12}>
                  <FormGroup>
                    <Label>Meta Description</Label>
                    <Input
                      type="textarea"
                      rows="3"
                      maxLength={320}
                      value={formData.seo.metaDescription}
                      onChange={(e) =>
                        updateSeo("metaDescription", e.target.value)
                      }
                      placeholder="Enter meta description"
                    />
                    <small className="text-muted">
                      {formData.seo.metaDescription.length}/320 characters
                    </small>
                  </FormGroup>
                </Col>

                <Col xs={12}>
                  <FormGroup>
                    <Label>SEO Keywords</Label>
                    <Input
                      type="textarea"
                      rows="2"
                      value={formData.seo.keywords}
                      onChange={(e) =>
                        updateSeo("keywords", e.target.value)
                      }
                      placeholder="Enter keywords separated by commas"
                    />
                  </FormGroup>
                </Col>

                <Col xs={12}>
                  <FormGroup>
                    <Label>Canonical URL</Label>
                    <Input
                      value={formData.seo.canonicalUrl}
                      onChange={(e) =>
                        updateSeo("canonicalUrl", e.target.value)
                      }
                      placeholder="/products/product-name"
                    />
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label>Open Graph Title</Label>
                    <Input
                      value={formData.seo.ogTitle}
                      onChange={(e) =>
                        updateSeo("ogTitle", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label>Open Graph Description</Label>
                    <Input
                      value={formData.seo.ogDescription}
                      onChange={(e) =>
                        updateSeo("ogDescription", e.target.value)
                      }
                    />
                  </FormGroup>
                </Col>
              </Row>
            )}
          </ModalBody>

          <ModalFooter>
            <Button
              color="secondary"
              outline
              type="button"
              disabled={saving}
              onClick={toggle}
            >
              Cancel
            </Button>

            <Button color="primary" type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Saving...
                </>
              ) : isEdit ? (
                "Update Product"
              ) : (
                "Save Product"
              )}
            </Button>
          </ModalFooter>
        </Form>
      </PerfectScrollbar>
    </Modal>
  );
};

export default AddProduct;