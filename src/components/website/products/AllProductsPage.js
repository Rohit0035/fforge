
"use client";

import React, { useEffect, useState } from "react";
import {
    Container,
    Row,
    Col,
    Button,
} from "reactstrap";

import { FiSliders } from "react-icons/fi";
import Select from "react-select";

import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";
import ProductPagination from "./ProductPagination";
import ProductHero from "./ProductHero";

import api from "@/utils/axios";

const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest Arrivals" },
    { value: "name-az", label: "Name (A-Z)" },
    { value: "price-low-high", label: "Price - Low to High" },
    { value: "price-high-low", label: "Price - High to Low" },
];

const PRODUCTS_PER_PAGE = 12;

const AllProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState([]);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [sortBy, setSortBy] = useState(sortOptions[1]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showMobileFilter, setShowMobileFilter] = useState(false);

    // Fetch actual categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get("/website/categories");

                if (response.data.success) {
                    setCategories(response.data.categories || []);
                }
            } catch (err) {
                console.error("Error fetching categories:", err);
            }
        };

        fetchCategories();
    }, []);

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [search, category, brand, minPrice, maxPrice, sortBy]);

    // Fetch filtered products from backend
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const params = new URLSearchParams();

                params.set("page", currentPage);
                params.set("limit", PRODUCTS_PER_PAGE);
                params.set("sort", sortBy.value);

                if (search.trim()) {
                    params.set("search", search.trim());
                }

                if (category) {
                    params.set("category", category);
                }

                brand.forEach((item) => {
                    params.append("brand", item);
                });

                if (minPrice !== "") {
                    params.set("minPrice", minPrice);
                }

                if (maxPrice !== "") {
                    params.set("maxPrice", maxPrice);
                }

                const response = await api.get(
                    `/website/products?${params.toString()}`
                );

                if (response.data.success) {
                    const formattedProducts = (
                        response.data.products || []
                    ).map((product) => ({
                        ...product,
                        id: product._id,
                        model: product.sku || product.reference || "",
                        image: product.productImages?.[0] || null,
                        categoryName: product.category?.name || "",
                    }));

                    setProducts(formattedProducts);
                    setTotalProducts(response.data.count || 0);
                    setTotalPages(response.data.totalPages || 1);
                    setBrands(response.data.filters?.brands || []);
                } else {
                    setProducts([]);
                    setTotalProducts(0);
                    setTotalPages(1);
                    setBrands([]);
                }
            } catch (err) {
                console.error("Error fetching products:", err);
                setError(
                    err.response?.data?.message ||
                    "Unable to load products. Please try again."
                );
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        // Small delay avoids making a request for every search keystroke
        const timeout = setTimeout(fetchProducts, 350);

        return () => clearTimeout(timeout);
    }, [
        search,
        category,
        brand,
        minPrice,
        maxPrice,
        sortBy,
        currentPage,
    ]);

    const resetFilters = () => {
        setSearch("");
        setCategory("");
        setBrand([]);
        setMinPrice("");
        setMaxPrice("");
        setSortBy(sortOptions[1]);
        setCurrentPage(1);
    };

    const filterProps = {
        search,
        setSearch,
        category,
        setCategory,
        brand,
        setBrand,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        categories,
        brands,
        resetFilters,
    };

    return (
        <>
            <ProductHero />

            <section className="py-4 bg-light">
                <Container>
                    <Row>
                        {/* Desktop filters */}
                        <Col lg="3" className="mb-3">
                            <div
                                className="sticky-top d-none d-lg-block"
                                style={{ top: "100px" }}
                            >
                                <ProductFilters {...filterProps} />
                            </div>

                            {/* Mobile filters */}
                            <div className="d-lg-none mb-3">
                                <Button
                                    color="dark"
                                    outline
                                    className="w-100 rounded-pill"
                                    onClick={() =>
                                        setShowMobileFilter(!showMobileFilter)
                                    }
                                >
                                    <FiSliders className="me-2" />
                                    {showMobileFilter
                                        ? "Hide Filters"
                                        : "Show Filters"}
                                </Button>

                                {showMobileFilter && (
                                    <div className="mt-3">
                                        <ProductFilters {...filterProps} />
                                    </div>
                                )}
                            </div>
                        </Col>

                        {/* Products */}
                        <Col lg="9" className="mb-3">
                            <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                                <div className="d-flex align-items-center gap-2">
                                    <span className="fw-semibold">
                                        {totalProducts}
                                    </span>

                                    <span className="fw-bold small">
                                        products found
                                    </span>
                                </div>

                                <Select
                                    value={sortBy}
                                    onChange={(selected) => {
                                        if (selected) setSortBy(selected);
                                    }}
                                    options={sortOptions}
                                    isSearchable={false}
                                    placeholder="Sort By"
                                    styles={{
                                        container: (provided) => ({
                                            ...provided,
                                            width: "200px",
                                        }),
                                    }}
                                />
                            </div>

                            {loading ? (
                                <div className="text-center py-5">
                                    <div
                                        className="spinner-border"
                                        role="status"
                                    >
                                        <span className="visually-hidden">
                                            Loading...
                                        </span>
                                    </div>
                                </div>
                            ) : error ? (
                                <p className="text-danger text-center py-5">
                                    {error}
                                </p>
                            ) : products.length === 0 ? (
                                <p className="text-center py-5">
                                    No products found matching your filters.
                                </p>
                            ) : (
                                <ProductGrid products={products} />
                            )}

                            {!loading && !error && totalPages > 1 && (
                                <ProductPagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    setCurrentPage={setCurrentPage}
                                />
                            )}
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    );
};

export default AllProductsPage;
