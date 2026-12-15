
"use client";

import React, { useEffect, useState } from "react";
import { Container } from "reactstrap";
import Link from "next/link";

import api from "@/utils/axios";

const AdBanner = () => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/website/ad-banners");

                if (response.data.success) {
                    setBanners(response.data.banners || []);
                } else {
                    setBanners([]);
                }
            } catch (err) {
                console.error("Error fetching ad banners:", err);
                setError("Unable to load banners.");
            } finally {
                setLoading(false);
            }
        };

        fetchBanners();
    }, []);

    if (loading || error || banners.length === 0) {
        return null;
    }

    return (
        <>
            {banners.map((banner) => (
                <section
                    key={banner._id}
                    className="py-4"
                    data-aos="zoom-in"
                >
                    <Container>
                        <Link
                            href={banner.link || "#"}
                            className="d-block text-decoration-none"
                        >
                            <img
                                src={banner.image}
                                alt="Advertisement"
                                className="img-fluid w-100 rounded-4 d-block"
                            />
                        </Link>
                    </Container>
                </section>
            ))}
        </>
    );
};

export default AdBanner;
