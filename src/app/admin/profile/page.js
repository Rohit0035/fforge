
"use client";

import React, { useState } from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Form,
    FormGroup,
    Label,
    Input,
    InputGroup,
    InputGroupText,
    Badge,
    Progress,
    Nav,
    NavItem,
    NavLink,
} from "reactstrap";

import {
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiShield,
    FiLock,
    FiEdit,
    FiCamera,
    FiSave,
    FiCalendar,
    FiClock,
    FiActivity,
    FiKey,
    FiCheckCircle,
    FiEye,
    FiEyeOff,
    FiGlobe,
    FiMonitor,
    FiSettings,
} from "react-icons/fi";

import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

const initialProfile = {
    fullName: "Joseph William",
    email: "admin@example.com",
    phone: "+91 98765 43210",
    designation: "System Administrator",
    company: "Alpha Edge Technologies",
    address: "Bhopal, Madhya Pradesh, India",
    bio: "Managing platform operations, users and business activities.",
    website: "www.alphaedge.com",
};

const SuperAdminProfile = () => {
    const [profile, setProfile] = useState(initialProfile);
    const [editMode, setEditMode] = useState(false);
    const [activeTab, setActiveTab] = useState("profile");

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const [profileImage, setProfileImage] = useState(
        "https://ui-avatars.com/api/?name=John+Smith&background=123c69&color=fff&size=300"
    );

    const handleProfileChange = (field, value) => {
        setProfile((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
            setProfileImage(reader.result);
        };

        reader.readAsDataURL(file);
    };

    const handleProfileSave = (event) => {
        event.preventDefault();
        setEditMode(false);
        alert("Profile updated successfully!");
    };

    const handlePasswordChange = (event) => {
        event.preventDefault();

        if (passwordData.newPassword.length < 8) {
            alert("New password must contain at least 8 characters.");
            return;
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("New password and confirm password do not match.");
            return;
        }

        alert("Password updated successfully!");

        setPasswordData({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        });
    };

    const togglePasswordVisibility = (field) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    return (
        <AdminLayout>
            <Breadcrumb
                title="My Profile"
                items={[
                    { label: "Home", href: "#" },
                    { label: "My Profile", href: "#" },
                ]}
            />
            <section className="py-3 py-md-4">
                <Container>
                    <Card className="border-0 shadow-sm overflow-hidden mb-4">
                        <div className="gradient-bg-dark text-white p-3 p-md-4">
                            <Row className="align-items-center g-3">
                                <Col md={8}>
                                    <Badge color="light" className="text-primary mb-2">
                                        <FiShield className="me-1" />
                                        SUPER ADMIN ACCOUNT
                                    </Badge>

                                    <h3 className="fw-bold mb-1 text-white">
                                        Welcome back, {profile.fullName.split(" ")[0]}!
                                    </h3>

                                    <p className="mb-0 text-white">
                                        Manage your profile, security and account preferences.
                                    </p>
                                </Col>

                                <Col md={4} className="text-md-end">
                                    <Button
                                        color="light"
                                        className="text-primary fw-semibold"
                                        onClick={() => setEditMode(!editMode)}
                                    >
                                        <FiEdit className="me-2" />
                                        {editMode ? "Cancel Editing" : "Edit Profile"}
                                    </Button>
                                </Col>
                            </Row>
                        </div>

                        <CardBody className="p-3 p-md-4">
                            <Row className="align-items-center g-4">
                                <Col xs={12} md={12}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <img
                                                src={profileImage}
                                                alt="Admin profile"
                                                className="rounded-circle border border-3 border-primary"
                                                width="110"
                                                height="110"
                                                style={{ objectFit: "cover" }}
                                            />

                                            <Label
                                                for="profileImage"
                                                className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2 mb-0"
                                                role="button"
                                            >
                                                <FiCamera size={15} />
                                            </Label>

                                            <Input
                                                id="profileImage"
                                                type="file"
                                                accept="image/*"
                                                className="d-none"
                                                onChange={handleImageChange}
                                            />
                                        </div>

                                        <div>
                                            <h4 className="fw-bold mb-1">
                                                {profile.fullName}
                                            </h4>

                                            <p className="text-muted mb-2">
                                                {profile.designation}
                                            </p>

                                            <div className="d-flex flex-wrap gap-2">
                                                <Badge color="primary">
                                                    <FiShield className="me-1" />
                                                    Super Admin
                                                </Badge>

                                                <Badge color="success">
                                                    <FiCheckCircle className="me-1" />
                                                    Verified Account
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </Col>


                            </Row>
                        </CardBody>
                    </Card>



                    <Card className="border-0 shadow-sm">
                        <CardBody className="p-0">
                            <Nav tabs className="px-3 pt-2">
                                <NavItem>
                                    <NavLink
                                        href="#"
                                        active={activeTab === "profile"}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setActiveTab("profile");
                                        }}
                                    >
                                        <FiUser className="me-2" />
                                        Personal Information
                                    </NavLink>
                                </NavItem>

                                <NavItem>
                                    <NavLink
                                        href="#"
                                        active={activeTab === "security"}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setActiveTab("security");
                                        }}
                                    >
                                        <FiLock className="me-2" />
                                        Security
                                    </NavLink>
                                </NavItem>

                                <NavItem>
                                    <NavLink
                                        href="#"
                                        active={activeTab === "account"}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setActiveTab("account");
                                        }}
                                    >
                                        <FiSettings className="me-2" />
                                        Account Details
                                    </NavLink>
                                </NavItem>
                            </Nav>

                            <div className="p-3 p-md-4">
                                {/* Personal Information */}
                                {activeTab === "profile" && (
                                    <Form onSubmit={handleProfileSave}>
                                        <div className="d-flex justify-content-between align-items-center mb-4">
                                            <div>
                                                <h5 className="fw-bold mb-1">
                                                    Personal Information
                                                </h5>
                                                <p className="text-muted small mb-0">
                                                    Update your personal and contact details.
                                                </p>
                                            </div>

                                            {!editMode && (
                                                <Button
                                                    color="primary"
                                                    outline
                                                    size="sm"
                                                    type="button"
                                                    onClick={() => setEditMode(true)}
                                                >
                                                    <FiEdit className="me-1" />
                                                    Edit Details
                                                </Button>
                                            )}
                                        </div>

                                        <Row>
                                            <Col md={6}>
                                                <FormGroup>
                                                    <Label>Full Name</Label>
                                                    <InputGroup>
                                                        <InputGroupText>
                                                            <FiUser />
                                                        </InputGroupText>
                                                        <Input
                                                            value={profile.fullName}
                                                            disabled={!editMode}
                                                            onChange={(e) =>
                                                                handleProfileChange(
                                                                    "fullName",
                                                                    e.target.value
                                                                )
                                                            }
                                                            required
                                                        />
                                                    </InputGroup>
                                                </FormGroup>
                                            </Col>

                                            <Col md={6}>
                                                <FormGroup>
                                                    <Label>Email Address</Label>
                                                    <InputGroup>
                                                        <InputGroupText>
                                                            <FiMail />
                                                        </InputGroupText>
                                                        <Input
                                                            type="email"
                                                            value={profile.email}
                                                            disabled={!editMode}
                                                            onChange={(e) =>
                                                                handleProfileChange(
                                                                    "email",
                                                                    e.target.value
                                                                )
                                                            }
                                                            required
                                                        />
                                                    </InputGroup>
                                                </FormGroup>
                                            </Col>

                                            <Col md={6}>
                                                <FormGroup>
                                                    <Label>Phone Number</Label>
                                                    <InputGroup>
                                                        <InputGroupText>
                                                            <FiPhone />
                                                        </InputGroupText>
                                                        <Input
                                                            value={profile.phone}
                                                            disabled={!editMode}
                                                            onChange={(e) =>
                                                                handleProfileChange(
                                                                    "phone",
                                                                    e.target.value
                                                                )
                                                            }
                                                        />
                                                    </InputGroup>
                                                </FormGroup>
                                            </Col>

                                            <Col md={6}>
                                                <FormGroup>
                                                    <Label>Designation</Label>
                                                    <InputGroup>
                                                        <InputGroupText>
                                                            <FiShield />
                                                        </InputGroupText>
                                                        <Input
                                                            value={profile.designation}
                                                            disabled={!editMode}
                                                            onChange={(e) =>
                                                                handleProfileChange(
                                                                    "designation",
                                                                    e.target.value
                                                                )
                                                            }
                                                        />
                                                    </InputGroup>
                                                </FormGroup>
                                            </Col>

                                            <Col md={6}>
                                                <FormGroup>
                                                    <Label>Company Name</Label>
                                                    <Input
                                                        value={profile.company}
                                                        disabled={!editMode}
                                                        onChange={(e) =>
                                                            handleProfileChange(
                                                                "company",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </FormGroup>
                                            </Col>

                                            <Col md={6}>
                                                <FormGroup>
                                                    <Label>Website</Label>
                                                    <InputGroup>
                                                        <InputGroupText>
                                                            <FiGlobe />
                                                        </InputGroupText>
                                                        <Input
                                                            value={profile.website}
                                                            disabled={!editMode}
                                                            onChange={(e) =>
                                                                handleProfileChange(
                                                                    "website",
                                                                    e.target.value
                                                                )
                                                            }
                                                        />
                                                    </InputGroup>
                                                </FormGroup>
                                            </Col>

                                            <Col md={12}>
                                                <FormGroup>
                                                    <Label>Address</Label>
                                                    <InputGroup>
                                                        <InputGroupText>
                                                            <FiMapPin />
                                                        </InputGroupText>
                                                        <Input
                                                            value={profile.address}
                                                            disabled={!editMode}
                                                            onChange={(e) =>
                                                                handleProfileChange(
                                                                    "address",
                                                                    e.target.value
                                                                )
                                                            }
                                                        />
                                                    </InputGroup>
                                                </FormGroup>
                                            </Col>

                                            <Col md={12}>
                                                <FormGroup>
                                                    <Label>About Me</Label>
                                                    <Input
                                                        type="textarea"
                                                        rows="3"
                                                        value={profile.bio}
                                                        disabled={!editMode}
                                                        onChange={(e) =>
                                                            handleProfileChange(
                                                                "bio",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </FormGroup>
                                            </Col>
                                        </Row>

                                        {editMode && (
                                            <div className="d-flex justify-content-end gap-2 mt-3">
                                                <Button
                                                    color="secondary"
                                                    outline
                                                    type="button"
                                                    onClick={() => {
                                                        setProfile(initialProfile);
                                                        setEditMode(false);
                                                    }}
                                                >
                                                    Cancel
                                                </Button>

                                                <Button color="primary" type="submit">
                                                    <FiSave className="me-2" />
                                                    Save Changes
                                                </Button>
                                            </div>
                                        )}
                                    </Form>
                                )}

                                {/* Security */}
                                {activeTab === "security" && (
                                    <div>
                                        <h5 className="fw-bold mb-1">
                                            Security Settings
                                        </h5>
                                        <p className="text-muted small mb-4">
                                            Keep your administrator account secure.
                                        </p>

                                        <Row>
                                            <Col lg={7}>
                                                <Card className="border mb-4">
                                                    <CardBody>
                                                        <h6 className="fw-bold mb-3">
                                                            <FiKey className="me-2 text-primary" />
                                                            Change Password
                                                        </h6>

                                                        <Form onSubmit={handlePasswordChange}>
                                                            {[
                                                                {
                                                                    label: "Current Password",
                                                                    field: "currentPassword",
                                                                    key: "current",
                                                                },
                                                                {
                                                                    label: "New Password",
                                                                    field: "newPassword",
                                                                    key: "new",
                                                                },
                                                                {
                                                                    label: "Confirm New Password",
                                                                    field: "confirmPassword",
                                                                    key: "confirm",
                                                                },
                                                            ].map((item) => (
                                                                <FormGroup key={item.field}>
                                                                    <Label>{item.label}</Label>

                                                                    <InputGroup>
                                                                        <Input
                                                                            type={
                                                                                showPasswords[item.key]
                                                                                    ? "text"
                                                                                    : "password"
                                                                            }
                                                                            value={passwordData[item.field]}
                                                                            minLength={
                                                                                item.field === "currentPassword"
                                                                                    ? undefined
                                                                                    : 8
                                                                            }
                                                                            required
                                                                            onChange={(e) =>
                                                                                setPasswordData((prev) => ({
                                                                                    ...prev,
                                                                                    [item.field]: e.target.value,
                                                                                }))
                                                                            }
                                                                        />

                                                                        <InputGroupText
                                                                            role="button"
                                                                            onClick={() =>
                                                                                togglePasswordVisibility(item.key)
                                                                            }
                                                                        >
                                                                            {showPasswords[item.key] ? (
                                                                                <FiEyeOff />
                                                                            ) : (
                                                                                <FiEye />
                                                                            )}
                                                                        </InputGroupText>
                                                                    </InputGroup>
                                                                </FormGroup>
                                                            ))}

                                                            <Button color="primary" type="submit">
                                                                <FiLock className="me-2" />
                                                                Update Password
                                                            </Button>
                                                        </Form>
                                                    </CardBody>
                                                </Card>
                                            </Col>

                                            <Col lg={5}>
                                                <Card className="border bg-light h-100">
                                                    <CardBody>
                                                        <div className="bg-success bg-opacity-10 text-success rounded-circle p-3 d-inline-flex mb-3">
                                                            <FiShield size={25} />
                                                        </div>

                                                        <h6 className="fw-bold">
                                                            Account Protection
                                                        </h6>

                                                        <p className="text-muted small">
                                                            Your account has administrator-level access.
                                                            Keep your login credentials private and use
                                                            a strong password.
                                                        </p>

                                                        <div className="d-flex align-items-center gap-2 mb-2">
                                                            <FiCheckCircle className="text-success" />
                                                            <span className="small">
                                                                Secure admin account
                                                            </span>
                                                        </div>

                                                        <div className="d-flex align-items-center gap-2">
                                                            <FiCheckCircle className="text-success" />
                                                            <span className="small">
                                                                Password protection
                                                            </span>
                                                        </div>
                                                    </CardBody>
                                                </Card>
                                            </Col>
                                        </Row>
                                    </div>
                                )}

                                {/* Account Details */}
                                {activeTab === "account" && (
                                    <div>
                                        <h5 className="fw-bold mb-1">
                                            Account Details
                                        </h5>

                                        <p className="text-muted small mb-4">
                                            Your administrator account information.
                                        </p>

                                        <Row className="g-3">
                                            <Col md={6}>
                                                <Card className="border h-100">
                                                    <CardBody>
                                                        <div className="text-muted small mb-2">
                                                            ACCOUNT ID
                                                        </div>
                                                        <h6 className="fw-bold mb-0">
                                                            ADM-0001
                                                        </h6>
                                                    </CardBody>
                                                </Card>
                                            </Col>

                                            <Col md={6}>
                                                <Card className="border h-100">
                                                    <CardBody>
                                                        <div className="text-muted small mb-2">
                                                            ACCOUNT ROLE
                                                        </div>
                                                        <h6 className="fw-bold text-primary mb-0">
                                                            Super Administrator
                                                        </h6>
                                                    </CardBody>
                                                </Card>
                                            </Col>

                                            <Col md={6}>
                                                <Card className="border h-100">
                                                    <CardBody>
                                                        <div className="text-muted small mb-2">
                                                            ACCOUNT CREATED
                                                        </div>
                                                        <h6 className="fw-bold mb-0">
                                                            <FiCalendar className="me-2 text-primary" />
                                                            01 January 2026
                                                        </h6>
                                                    </CardBody>
                                                </Card>
                                            </Col>

                                            <Col md={6}>
                                                <Card className="border h-100">
                                                    <CardBody>
                                                        <div className="text-muted small mb-2">
                                                            LAST LOGIN
                                                        </div>
                                                        <h6 className="fw-bold mb-0">
                                                            <FiClock className="me-2 text-success" />
                                                            Today, 09:45 AM
                                                        </h6>
                                                    </CardBody>
                                                </Card>
                                            </Col>

                                            <Col md={12}>
                                                <Card className="border">
                                                    <CardBody>
                                                        <div className="d-flex align-items-center gap-3">
                                                            <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-3">
                                                                <FiMonitor size={24} />
                                                            </div>
                                                            <div>
                                                                <h6 className="fw-bold mb-1">
                                                                    Admin Dashboard Access
                                                                </h6>
                                                                <p className="text-muted small mb-0">
                                                                    Full administrative access to platform
                                                                    management and configuration.
                                                                </p>
                                                            </div>
                                                            <div className="ms-auto">
                                                                <Badge color="success">Enabled</Badge>
                                                            </div>
                                                        </div>
                                                    </CardBody>
                                                </Card>
                                            </Col>
                                        </Row>
                                    </div>
                                )}
                            </div>
                        </CardBody>
                    </Card>
                </Container>
            </section>
        </AdminLayout>
    );
};

export default SuperAdminProfile;
