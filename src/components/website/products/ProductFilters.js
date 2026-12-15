
"use client";

import React from "react";
import {
    Card,
    CardBody,
    Input,
    Button,
    Label,
} from "reactstrap";
import Select from "react-select";
import {
    FiSearch,
    FiRefreshCw,
    FiSmartphone,
    FiCpu,
} from "react-icons/fi";

const ProductFilters = ({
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
    categories = [],
    brands = [],
    resetFilters,
}) => {
    const categoryOptions = categories.map((item) => ({
        value: item._id,
        label: item.name,
    }));

    const brandOptions = brands.map((item) => ({
        value: item,
        label: item,
    }));

    const selectStyle = {
        control: (base) => ({
            ...base,
            minHeight: "44px",
            borderRadius: "10px",
            borderColor: "#dee2e6",
            boxShadow: "none",
        }),
        multiValue: (base) => ({
            ...base,
            borderRadius: "20px",
        }),
        option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected
                ? "#212529"
                : state.isFocused
                    ? "#f8f9fa"
                    : "#fff",
            color: state.isSelected ? "#fff" : "#212529",
        }),
    };

    return (
        <Card className="border-0 shadow-sm rounded-4">
            <CardBody className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold mb-0">
                        Filter Products
                    </h5>

                    <Button
                        color="link"
                        className="p-0 text-muted text-decoration-none"
                        onClick={resetFilters}
                    >
                        <FiRefreshCw size={14} className="me-1" />
                        Reset
                    </Button>
                </div>

                <hr />

                {/* Search */}
                <div className="mb-4">
                    <Label className="fw-semibold">
                        Search Product
                    </Label>

                    <div className="position-relative">
                        <FiSearch
                            className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"
                            size={18}
                        />

                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products..."
                            className="rounded-pill ps-5 py-2"
                        />
                    </div>
                </div>

                {/* Category */}
                <div className="mb-4">
                    <Label className="fw-semibold">
                        <FiSmartphone className="me-2" />
                        Category
                    </Label>

                    <Select
                        isClearable
                        options={categoryOptions}
                        value={
                            categoryOptions.find(
                                (option) => option.value === category
                            ) || null
                        }
                        onChange={(selected) =>
                            setCategory(selected?.value || "")
                        }
                        placeholder="Select category..."
                        styles={selectStyle}
                    />
                </div>

                {/* Brand */}
                <div className="mb-4">
                    <Label className="fw-semibold">
                        <FiCpu className="me-2" />
                        Brand
                    </Label>

                    <Select
                        isMulti
                        options={brandOptions}
                        value={brandOptions.filter((option) =>
                            brand.includes(option.value)
                        )}
                        onChange={(selected) =>
                            setBrand(
                                selected
                                    ? selected.map((item) => item.value)
                                    : []
                            )
                        }
                        placeholder="Select brands..."
                        closeMenuOnSelect={false}
                        styles={selectStyle}
                    />
                </div>

                {/* Price range */}
                <div className="mb-3">
                    <Label className="fw-semibold">
                        Price Range
                    </Label>

                    <div className="d-flex gap-2">
                        <Input
                            type="number"
                            min="0"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            placeholder="Min price"
                            className="rounded-3"
                        />

                        <Input
                            type="number"
                            min="0"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            placeholder="Max price"
                            className="rounded-3"
                        />
                    </div>
                </div>
            </CardBody>
        </Card>
    );
};

export default ProductFilters;
