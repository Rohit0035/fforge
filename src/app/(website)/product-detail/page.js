
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Container } from "reactstrap";

import api from "@/utils/axios";

import Breadcrumbs from "@/components/website/common/Breadcrumbs";
import ConsultationSection from "@/components/website/common/ConsultationSection";
import ProductInfo from "@/components/website/product-details/ProductInfo";
import AdditionalInformation from "@/components/website/products/AdditionalInformation";
import RelatedProducts from "@/components/website/products/RelatedProducts";
import ServiceHighlights from "@/components/website/products/ServiceHighlights";
import ProductReviews from "@/components/website/ProductReviews";

const ProductDetailPage = () => {
    const params = useParams();
    const slug = params?.slug;

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!slug) return;

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);

                const response = await api.get(
                    `/website/products/${encodeURIComponent(slug)}`
                );

                if (response.data.success) {
                    setProduct(response.data.product);
                } else {
                    setError("Product not found.");
                }
            } catch (err) {
                console.error("Error fetching product:", err);

                setError(
                    err.response?.status === 404
                        ? "Product not found."
                        : err.response?.data?.message ||
                          "Unable to load product. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [slug]);

    if (loading) {
        return (
            <section className="py-5">
                <Container className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                    <p className="mt-3">Loading product details...</p>
                </Container>
            </section>
        );
    }

    if (error || !product) {
        return (
            <section className="py-5">
                <Container className="text-center">
                    <h2 className="h4 fw-bold">
                        {error || "Product not found."}
                    </h2>
                    <a href="/products" className="btn btn-primary mt-3">
                        Browse Products
                    </a>
                </Container>
            </section>
        );
    }

    const categoryName = product.category?.name || "Products";
    const categorySlug = product.category?.slug;

    const breadcrumbItems = [
        {
            label: "Products",
            href: "/products",
        },
        {
            label: categoryName,
            href: categorySlug
                ? `/products/${categorySlug}`
                : "/products",
        },
        {
            label: product.name,
            href: "#",
        },
    ];

    return (
        <>
            <Breadcrumbs items={breadcrumbItems} />

            <ProductInfo product={product} />

            <ServiceHighlights />

            <AdditionalInformation product={product} />


            889889898

            <ProductReviews/>

            <RelatedProducts product={product} />

            <ConsultationSection />
        </>
    );
};

export default ProductDetailPage;
