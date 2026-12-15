"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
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
    Badge,
    Spinner,
} from "reactstrap";

import DataTable from "react-data-table-component";
import { FiPlus, FiEdit, FiTrash2, FiSearch } from "react-icons/fi";

import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";
import AddProduct from "@/components/admins/products/AddProducts";
import api from "@/utils/axios";
import toast from "react-hot-toast";

const sampleImage =
    "https://placehold.co/500x400/e8f1ff/0755a5?text=Product";

const getImageUrl = (image) => {
    if (!image) return sampleImage;

    if (typeof image === "string") return image;

    return image.url || image.image || image.path || image.preview || sampleImage;
};

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [modal, setModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");
    const [categories, setCategories] = useState([]);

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

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/product");
            setProducts(response.data.data);
        } catch (err) {
            console.error("Fetch products error:", err);
            setError(
                err.response?.data?.message || "Unable to load products."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const openAddModal = () => {
        setSelectedProduct(null);
        setModal(true);
    };

    const openEditModal = (product) => {
        setSelectedProduct(product);
        setModal(true);
    };

    // AddProduct sends FormData to this function.
    const handleSaveProduct = async (formData, productId) => {
        try {
            if (productId) {
                await api.put(`/product/${productId}`, formData);
                toast.success('Product updated successfully')
            } else {
                await api.post("/product", formData);
                toast.success('Product saved successfully')
            }
            setModal(false);
            setSelectedProduct(null);
            await fetchProducts();


            return true;
        } catch (err) {
            toast.error('Unable to save product')
            console.error("Save product error:", err);
            throw new Error(
                err.response?.data?.message || "Unable to save product."
            );
        }
    };

    const handleDelete = async (id) => {
        if (!id) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        setDeletingId(id);

        try {
            await api.delete(`/product/${id}`);
            toast.success('Product deleted successfully')

            setProducts((prev) =>
                prev.filter((product) => product.id !== id && product._id !== id)
            );
        } catch (err) {
            console.error("Delete product error:", err);
            toast.error('Unable to delete product')
            // alert(
            //     err.response?.data?.message || "Unable to delete product."
            // );
        } finally {
            setDeletingId(null);
        }
    };

    const filteredProducts = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        if (!keyword) return products;
        
        return products.filter((product) =>
            [
                product.name,
                product.sku,
                product.brand,
                product.category,
                product.reference,
            ].some((value) =>
                String(value || "").toLowerCase().includes(keyword)
            )
        );
    }, [products, search]);

    const ExpandedProduct = ({ data }) => (
        <div className="p-3 p-md-4 bg-light border-top">
            <Row className="g-4">
                <Col lg={4}>
                    <h6 className="fw-bold mb-3">Product Images</h6>

                    <div className="d-flex flex-wrap gap-2">
                        {(data.productImages || []).map((image, index) => (
                            <img
                                key={index}
                                src={getImageUrl(image)}
                                alt={`${data.name} ${index + 1}`}
                                width="75"
                                height="75"
                                className="border rounded bg-white p-1"
                                style={{ objectFit: "contain" }}
                            />
                        ))}
                    </div>

                    <h6 className="fw-bold mt-4 mb-3">Product Information</h6>

                    <p className="small mb-1">
                        <strong>Condition:</strong> {data.condition || "-"}
                    </p>
                    <p className="small mb-1">
                        <strong>Reference:</strong> {data.reference || "-"}
                    </p>
                    <p className="small mb-1">
                        <strong>OEM / REF:</strong> {data.oemReference || "-"}
                    </p>
                    <p className="small mb-1">
                        <strong>Price:</strong> {data.price || "On request"}
                    </p>
                    <p className="small mb-1">
                        <strong>Warranty:</strong> {data.warranty || "-"}
                    </p>
                    <p className="small mb-1">
                        <strong>Lead Time:</strong> {data.leadTime || "-"}
                    </p>
                    <p className="small mb-1">
                        <strong>Shipping:</strong> {data.shipping || "-"}
                    </p>
                </Col>

                <Col lg={4}>
                    <h6 className="fw-bold mb-3">Specifications</h6>

                    {data.specifications?.length ? (
                        <div className="table-responsive">
                            <table className="table table-sm table-bordered bg-white">
                                <tbody>
                                    {data.specifications.map((spec, index) => (
                                        <tr key={index}>
                                            <th>{spec.label}</th>
                                            <td>{spec.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="small text-muted">
                            No specifications available.
                        </p>
                    )}
                </Col>

                <Col lg={4}>
                    <h6 className="fw-bold mb-3">Availability & Condition</h6>

                    <Badge color="success" className="mb-3">
                        {data.factorySealed
                            ? "Factory Sealed New"
                            : data.condition || "Not specified"}
                    </Badge>

                    <p className="small">{data.availability || "-"}</p>

                    <ul className="small ps-3">
                        {(data.sealedDescription || []).map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>

                    <h6 className="fw-bold mt-3 mb-2">Key Features</h6>

                    {(data.keyFeatures || []).map((feature, index) => (
                        <div key={index} className="mb-2">
                            <strong className="small">{feature.title}</strong>
                            <p className="small text-muted mb-0">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </Col>

                <Col xs={12}>
                    <h6 className="fw-bold">Additional Information</h6>
                    <p className="small text-muted">
                        {data.additionalInformation || "No additional information."}
                    </p>
                </Col>

                <Col xs={12}>
                    <h6 className="fw-bold">SEO Information</h6>
                    <div className="bg-white border rounded p-3">
                        <p className="small mb-2">
                            <strong>Meta Title:</strong> {data.seo?.metaTitle || "-"}
                        </p>
                        <p className="small mb-2">
                            <strong>Meta Description:</strong>{" "}
                            {data.seo?.metaDescription || "-"}
                        </p>
                        <p className="small mb-2">
                            <strong>Keywords:</strong> {data.seo?.keywords || "-"}
                        </p>
                        <p className="small mb-0">
                            <strong>Canonical URL:</strong>{" "}
                            {data.seo?.canonicalUrl || "-"}
                        </p>
                    </div>
                </Col>
            </Row>
        </div>
    );

    const columns = [
        {
            name: "Product",
            selector: (row) => row.name,
            sortable: true,
            grow: 2,
            cell: (row) => (
                <div className="d-flex align-items-center gap-2 py-2">
                    <img
                        src={getImageUrl(row.productImages?.[0])}
                        alt={row.name}
                        width="55"
                        height="55"
                        className="rounded border bg-white"
                        style={{ objectFit: "contain" }}
                    />
                    <div>
                        <div className="fw-semibold">{row.name}</div>
                        <small className="text-muted">
                            {row.sku || row.reference}
                        </small>
                    </div>
                </div>
            ),
        },
        {
            name: "Brand",
            selector: (row) => row.brand,
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Category",
            selector: (row) => row.category?.name,
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Condition",
            selector: (row) => row.condition,
            sortable: true,
            width: "125px",
            cell: (row) => (
                <Badge color="success">{row.condition || "-"}</Badge>
            ),
        },
        {
            name: "Availability",
            selector: (row) => row.availability,
            sortable: true,
            grow: 1.5,
        },
        {
            name: "Status",
            selector: (row) => row.status,
            sortable: true,
            width: "100px",
            cell: (row) => (
                <Badge color={row.status === "Active" ? "success" : "secondary"}>
                    {row.status || "-"}
                </Badge>
            ),
        },
        {
            name: "Actions",
            cell: (row) => {
                const id = row.id || row._id;

                return (
                    <div className="d-flex gap-2">
                        <Button
                            color="primary"
                            outline
                            size="sm"
                            className="p-2 rounded-2"
                            title="Edit product"
                            onClick={() => openEditModal(row)}
                        >
                            <FiEdit />
                        </Button>

                        <Button
                            color="danger"
                            outline
                            size="sm"
                            className="p-2 rounded-2"
                            title="Delete product"
                            disabled={deletingId === id}
                            onClick={() => handleDelete(id)}
                        >
                            {deletingId === id ? (
                                <Spinner size="sm" />
                            ) : (
                                <FiTrash2 />
                            )}
                        </Button>
                    </div>
                );
            },
            width: "115px",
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
                title="Product List"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Product List", href: "#" },
                ]}
            />

            <section className="py-3 py-md-4">
                <Container>
                    <Card className="border-0 shadow-sm">
                        <CardBody>
                            <Row className="align-items-center mb-3 g-3">
                                <Col md={6}>
                                    <InputGroup style={{ maxWidth: "350px" }}>
                                        <InputGroupText>
                                            <FiSearch />
                                        </InputGroupText>
                                        <Input
                                            placeholder="Search product, SKU, brand..."
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                        />
                                    </InputGroup>
                                </Col>

                                <Col md={6} className="text-md-end">
                                    <Button color="primary" onClick={openAddModal}>
                                        <FiPlus className="me-2" />
                                        Add Product
                                    </Button>
                                </Col>
                            </Row>

                            {error && (
                                <div className="alert alert-danger">{error}</div>
                            )}

                            <DataTable
                                columns={columns}
                                data={filteredProducts}
                                customStyles={customStyles}
                                pagination
                                paginationPerPage={10}
                                paginationRowsPerPageOptions={[10, 25, 50, 100]}
                                highlightOnHover
                                striped
                                responsive
                                persistTableHead
                                progressPending={loading}
                                progressComponent={
                                    <div className="py-4">
                                        <Spinner color="primary" />
                                        <span className="ms-2">Loading products...</span>
                                    </div>
                                }
                                expandableRows
                                expandableRowsComponent={ExpandedProduct}
                                noDataComponent={
                                    <div className="py-4 text-muted">
                                        No products found.
                                    </div>
                                }
                            />
                        </CardBody>
                    </Card>

                    <AddProduct
                        isOpen={modal}
                        toggle={() => {
                            setModal(false);
                            setSelectedProduct(null);
                        }}
                        categories={categories}
                        product={selectedProduct}
                        onSave={handleSaveProduct}
                    />
                </Container>
            </section>
        </AdminLayout>
    );
};

export default ProductList;