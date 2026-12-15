
"use client";

import { useEffect, useState } from "react";
import { Container, Row, Col } from "reactstrap";
import toast from "react-hot-toast";

import api from "@/utils/axios";
import Breadcrumb from "@/components/admins/Breadcrumb";
import StatsCounter from "@/components/admins/dashboard/StatsCounter";
import LatestEnquiries from "@/components/admins/dashboard/LatestEnquiries";
import QuickEdit from "@/components/admins/dashboard/QuickEdit";

const initialDashboardData = {
    stats: {
        newEnquiries: 0,
        totalProducts: 0,
        averageRating: 0,
        uniqueVisitors: 0,
    },
    latestEnquiries: [],
    quickEdit: {},
};

const AdminDashboard = () => {
    const [dashboardData, setDashboardData] = useState(
        initialDashboardData
    );

    const [loading, setLoading] = useState(true);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            const res = await api.get("/dashboard");

            setDashboardData({
                ...initialDashboardData,
                ...res.data,
                stats: {
                    ...initialDashboardData.stats,
                    ...res.data.stats,
                },
            });

        } catch (error) {
            console.error("Dashboard API Error:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load dashboard data"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    return (
        <>
            <Breadcrumb
                title="Dashboard"
                items={[
                    { label: "Admin", href: "/admin" },
                    { label: "Dashboard", href: "#" },
                ]}
            />

            <StatsCounter
                stats={dashboardData.stats}
                loading={loading}
            />

            <section className="pt-2 pb-0">
                <Container>
                    <Row>
                        <Col lg="6" className="mb-2">
                            <LatestEnquiries
                                enquiries={dashboardData.latestEnquiries}
                                loading={loading}
                            />
                        </Col>

                        <Col lg="6" className="mb-2">
                            <QuickEdit
                                data={dashboardData.quickEdit}
                                loading={loading}
                            />
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    );
};

export default AdminDashboard;
