
"use client";

import { useEffect, useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    CardHeader,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
} from "reactstrap";
import {
    FiSave,
} from "react-icons/fi";
import { z } from "zod";
import toast from "react-hot-toast";

import api from "@/utils/axios";
import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

const API_URL = "/site-settings";

const initialSettings = {
    companyName: "",
    tagline: "",

    phone: "",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    postcode: "",
    country: "",

    linkedin: "",
    facebook: "",
    twitter: "",
    instagram: "",

    footerDescription: "",
    copyrightLine: "",
};

// Zod validation
const optionalUrl = (label) =>
    z.string()
        .trim()
        .max(300, `${label} cannot exceed 300 characters`)
        .refine(
            (value) => {
                if (!value) return true;

                try {
                    const url = new URL(value);
                    return ["http:", "https:"].includes(url.protocol);
                } catch {
                    return false;
                }
            },
            `${label} must be a valid URL`
        );

const settingsSchema = z.object({
    companyName: z.string()
        .trim()
        .min(1, "Company name is required")
        .max(120, "Company name cannot exceed 120 characters"),

    tagline: z.string()
        .trim()
        .max(160, "Tagline cannot exceed 160 characters"),

    phone: z.string()
        .trim()
        .max(40, "Phone cannot exceed 40 characters"),

    email: z.string()
        .trim()
        .max(160, "Email cannot exceed 160 characters")
        .refine(
            (value) => !value || z.string().email().safeParse(value).success,
            "Please enter a valid email address"
        ),

    addressLine1: z.string()
        .trim()
        .max(160, "Address line 1 cannot exceed 160 characters"),

    addressLine2: z.string()
        .trim()
        .max(160, "Address line 2 cannot exceed 160 characters"),

    city: z.string()
        .trim()
        .max(80, "City cannot exceed 80 characters"),

    postcode: z.string()
        .trim()
        .max(20, "Postcode cannot exceed 20 characters"),

    country: z.string()
        .trim()
        .max(80, "Country cannot exceed 80 characters"),

    linkedin: optionalUrl("LinkedIn URL"),
    facebook: optionalUrl("Facebook URL"),
    twitter: optionalUrl("Twitter URL"),
    instagram: optionalUrl("Instagram URL"),

    footerDescription: z.string()
        .trim()
        .max(400, "Footer description cannot exceed 400 characters"),

    copyrightLine: z.string()
        .trim()
        .max(200, "Copyright line cannot exceed 200 characters"),
});

const SiteSettingsPage = () => {
    const [settings, setSettings] = useState(initialSettings);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Convert nested API response into form fields
    const populateSettings = (data) => {
        if (!data) {
            setSettings(initialSettings);
            return;
        }

        setSettings({
            companyName: data.company?.companyName || "",
            tagline: data.company?.tagline || "",

            phone: data.contact?.phone || "",
            email: data.contact?.email || "",
            addressLine1: data.contact?.addressLine1 || "",
            addressLine2: data.contact?.addressLine2 || "",
            city: data.contact?.city || "",
            postcode: data.contact?.postcode || "",
            country: data.contact?.country || "",

            linkedin: data.socialLinks?.linkedin || "",
            facebook: data.socialLinks?.facebook || "",
            twitter: data.socialLinks?.twitter || "",
            instagram: data.socialLinks?.instagram || "",

            footerDescription: data.footer?.footerDescription || "",
            copyrightLine: data.footer?.copyrightLine || "",
        });
    };

    // Fetch existing settings
    const fetchSettings = async () => {
        try {
            setLoading(true);

            const res = await api.get(API_URL);

            populateSettings(res.data?.settings || null);
        } catch (error) {
            console.error("Error fetching site settings:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to fetch site settings"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setSettings((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear validation error for the changed field
        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    // Validate and save settings
    const handleSave = async (e) => {
        e.preventDefault();

        const validation = settingsSchema.safeParse(settings);

        if (!validation.success) {
            const fieldErrors = {};

            validation.error.issues.forEach((issue) => {
                const field = issue.path[0];

                if (field && !fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            });

            setErrors(fieldErrors);

            toast.error("Please fix the validation errors");
            return;
        }

        try {
            setSaving(true);
            setErrors({});

            // Backend expects flattened fields
            const payload = validation.data;

            const res = await api.post(API_URL, payload);

            // Populate the saved response so the form stays in sync
            if (res.data?.settings) {
                populateSettings(res.data.settings);
            }

            toast.success(
                res.data?.message || "Site settings saved successfully"
            );
        } catch (error) {
            console.error("Error saving site settings:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to save site settings. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Reusable input field
    const renderField = (
        label,
        name,
        maxLength,
        type = "text",
        placeholder = "",
        rows = 0
    ) => (
        <FormGroup className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
                <Label for={name} className="fw-semibold mb-0">
                    {label}
                </Label>

                <small className="text-muted">
                    {settings[name].length}/{maxLength}
                </small>
            </div>

            {rows > 0 ? (
                <Input
                    type="textarea"
                    id={name}
                    name={name}
                    rows={rows}
                    maxLength={maxLength}
                    value={settings[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    invalid={!!errors[name]}
                />
            ) : (
                <Input
                    type={type}
                    id={name}
                    name={name}
                    maxLength={maxLength}
                    value={settings[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    invalid={!!errors[name]}
                />
            )}

            {errors[name] && (
                <div className="text-danger small mt-1">
                    {errors[name]}
                </div>
            )}
        </FormGroup>
    );

    return (
        <AdminLayout>
            <Breadcrumb
                title="Site Settings"
                items={[
                    { label: "Home", href: "#" },
                    { label: "Site Settings", href: "#" },
                ]}
            />

            <section className="py-3 py-md-4">
                <Container>
                    {loading ? (
                        <div className="text-center py-5">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            />
                            <p className="text-muted mt-2 mb-0">
                                Loading site settings...
                            </p>
                        </div>
                    ) : (
                        <Form onSubmit={handleSave} noValidate>
                            <Row className="mb-4 align-items-center">
                                <Col md={12} className="text-md-end">
                                    <Button
                                        color="primary"
                                        type="submit"
                                        disabled={saving}
                                    >
                                        <FiSave className="me-2" />
                                        {saving ? "Saving..." : "Save Changes"}
                                    </Button>
                                </Col>
                            </Row>

                            {/* Company */}
                            <Card className="border-0 shadow-sm mb-4">
                                <CardHeader className="bg-white py-3">
                                    <h6 className="fw-bold mb-1">
                                        Company
                                    </h6>
                                    <small className="text-muted">
                                        Basic company information used across
                                        the website.
                                    </small>
                                </CardHeader>

                                <CardBody className="p-3 p-md-4">
                                    <Row>
                                        <Col md={6}>
                                            {renderField(
                                                "Company name",
                                                "companyName",
                                                120,
                                                "text",
                                                "Enter company name"
                                            )}
                                        </Col>

                                        <Col md={6}>
                                            {renderField(
                                                "Tagline",
                                                "tagline",
                                                160,
                                                "text",
                                                "Enter company tagline"
                                            )}
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>

                            {/* Contact Details */}
                            <Card className="border-0 shadow-sm mb-4">
                                <CardHeader className="bg-white py-3">
                                    <h6 className="fw-bold mb-1">
                                        Contact Details
                                    </h6>
                                    <small className="text-muted">
                                        Used in the footer, Contact page and
                                        page hero cards.
                                    </small>
                                </CardHeader>

                                <CardBody className="p-3 p-md-4">
                                    <Row>
                                        <Col md={6}>
                                            {renderField(
                                                "Phone",
                                                "phone",
                                                40,
                                                "tel",
                                                "Enter phone number"
                                            )}
                                        </Col>

                                        <Col md={6}>
                                            {renderField(
                                                "Email",
                                                "email",
                                                160,
                                                "email",
                                                "Enter email address"
                                            )}
                                        </Col>

                                        <Col md={6}>
                                            {renderField(
                                                "Address line 1",
                                                "addressLine1",
                                                160,
                                                "text",
                                                "Street address"
                                            )}
                                        </Col>

                                        <Col md={6}>
                                            {renderField(
                                                "Address line 2",
                                                "addressLine2",
                                                160,
                                                "text",
                                                "Building, area, landmark"
                                            )}
                                        </Col>

                                        <Col md={4}>
                                            {renderField(
                                                "City",
                                                "city",
                                                80,
                                                "text",
                                                "Enter city"
                                            )}
                                        </Col>

                                        <Col md={4}>
                                            {renderField(
                                                "Postcode",
                                                "postcode",
                                                20,
                                                "text",
                                                "Enter postcode"
                                            )}
                                        </Col>

                                        <Col md={4}>
                                            {renderField(
                                                "Country",
                                                "country",
                                                80,
                                                "text",
                                                "Enter country"
                                            )}
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>

                            {/* Social Links */}
                            <Card className="border-0 shadow-sm mb-4">
                                <CardHeader className="bg-white py-3">
                                    <h6 className="fw-bold mb-1">
                                        Social Links
                                    </h6>
                                    <small className="text-muted">
                                        Leave a link empty to hide that social
                                        media icon.
                                    </small>
                                </CardHeader>

                                <CardBody className="p-3 p-md-4">
                                    <Row>
                                        <Col md={6}>
                                            {renderField(
                                                "LinkedIn",
                                                "linkedin",
                                                300,
                                                "url",
                                                "https://linkedin.com/company/..."
                                            )}
                                        </Col>

                                        <Col md={6}>
                                            {renderField(
                                                "Facebook",
                                                "facebook",
                                                300,
                                                "url",
                                                "https://facebook.com/..."
                                            )}
                                        </Col>

                                        <Col md={6}>
                                            {renderField(
                                                "X / Twitter",
                                                "twitter",
                                                300,
                                                "url",
                                                "https://x.com/..."
                                            )}
                                        </Col>

                                        <Col md={6}>
                                            {renderField(
                                                "Instagram",
                                                "instagram",
                                                300,
                                                "url",
                                                "https://instagram.com/..."
                                            )}
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>

                            {/* Footer */}
                            <Card className="border-0 shadow-sm mb-4">
                                <CardHeader className="bg-white py-3">
                                    <h6 className="fw-bold mb-1">
                                        Footer
                                    </h6>
                                    <small className="text-muted">
                                        Website footer description and
                                        copyright information.
                                    </small>
                                </CardHeader>

                                <CardBody className="p-3 p-md-4">
                                    <Row>
                                        <Col md={12}>
                                            {renderField(
                                                "Footer description",
                                                "footerDescription",
                                                400,
                                                "text",
                                                "Enter a short company description for the footer",
                                                4
                                            )}
                                        </Col>

                                        <Col md={12}>
                                            {renderField(
                                                "Copyright line",
                                                "copyrightLine",
                                                200,
                                                "text",
                                                "Enter copyright text"
                                            )}
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>

                            <div className="d-flex justify-content-end mb-4">
                                <Button
                                    color="primary"
                                    type="submit"
                                    disabled={saving}
                                >
                                    <FiSave className="me-2" />
                                    {saving
                                        ? "Saving..."
                                        : "Save Site Settings"}
                                </Button>
                            </div>
                        </Form>
                    )}
                </Container>
            </section>
        </AdminLayout>
    );
};

export default SiteSettingsPage;
