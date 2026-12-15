
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  InputGroup,
  InputGroupText,
} from "reactstrap";

import DataTable from "react-data-table-component";

import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiSearch,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import { z } from "zod";
import toast from "react-hot-toast";

import api from "@/utils/axios";
import AdminLayout from "@/components/admins/AdminLayout";
import Breadcrumb from "@/components/admins/Breadcrumb";

const roleOptions = [
  "Admin",
  "Manager",
  "Editor",
];

const emptyForm = {
  fullName: "",
  email: "",
  password: "",
  role: "Admin",
};

// ========================================
// ZOD VALIDATION
// ========================================

const userSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .max(80, "Full name must not exceed 80 characters"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(200, "Email must not exceed 200 characters")
    .transform((value) => value.toLowerCase()),

  password: z.string(),

  role: z.enum(["Super Admin", "Admin", "Manager", "Editor"]),
});

// ========================================
// HELPERS
// ========================================

const getUserId = (user) => user?._id || user?.id;

const getRoleColor = (role) => {
  switch (role) {
    case "Super Admin":
      return "danger";
    case "Admin":
      return "primary";
    case "Manager":
      return "info";
    default:
      return "secondary";
  }
};

// ========================================
// MAIN COMPONENT
// ========================================

const AdminUserPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // ========================================
  // FETCH USERS
  // ========================================

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await api.get("/user");

      const responseData = res.data?.data ?? res.data;

      const userList = Array.isArray(responseData)
        ? responseData
        : responseData?.users || [];

      setUsers(userList);
    } catch (error) {
      console.error("Fetch users error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to fetch admin users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ========================================
  // MODAL
  // ========================================

  const resetForm = () => {
    setFormData(emptyForm);
    setErrors({});
    setEditingId(null);
    setShowPassword(false);
  };

  const toggleModal = () => {
    setModal((prev) => !prev);
  };

  const closeModal = () => {
    setModal(false);
    resetForm();
  };

  const openAddModal = () => {
    resetForm();
    setModal(true);
  };

  const openEditModal = (user) => {
    setEditingId(getUserId(user));

    setFormData({
      fullName: user.fullName || "",
      email: user.email || "",
      password: "",
      role: user.role || "Admin",
    });

    setErrors({});
    setShowPassword(false);
    setModal(true);
  };

  // ========================================
  // FORM CHANGE
  // ========================================

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  // ========================================
  // ZOD VALIDATION
  // ========================================

  const validateForm = () => {
    const result = userSchema.safeParse(formData);

    const fieldErrors = {};

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
    }

    // Password is required only while creating a user.
    if (!editingId && !formData.password) {
      fieldErrors.password = "Password is required";
    } 
    // else if (
    //   formData.password &&
    //   formData.password.length < 8
    // ) {
    //   fieldErrors.password =
    //     "Password must contain at least 8 characters";
    // }

    setErrors(fieldErrors);

    if (!result.success || Object.keys(fieldErrors).length > 0) {
      return null;
    }

    return result.data;
  };

  // ========================================
  // ADD / UPDATE USER
  // ========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validatedData = validateForm();

    if (!validatedData) return;

    const payload = {
      fullName: validatedData.fullName,
      email: validatedData.email,
      role: validatedData.role,
    };

    // Send password only when creating or changing it.
    if (validatedData.password) {
      payload.password = validatedData.password;
    }

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`${"/user"}/${editingId}`, payload);

        toast.success("Admin user updated successfully.");
      } else {
        await api.post("/user", payload);

        toast.success("Admin user added successfully.");
      }

      closeModal();

      await fetchUsers();
    } catch (error) {
      console.error("Save user error:", error);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // DELETE USER
  // ========================================

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this admin user?"
      )
    ) {
      return;
    }

    try {
      await api.delete(`${"/user"}/${id}`);

      toast.success("Admin user deleted successfully.");

      await fetchUsers();
    } catch (error) {
      console.error("Delete user error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to delete admin user."
      );
    }
  };

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredUsers = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return users.filter((user) => {
      return (
        (user.fullName || "").toLowerCase().includes(keyword) ||
        (user.email || "").toLowerCase().includes(keyword) ||
        (user.role || "").toLowerCase().includes(keyword)
      );
    });
  }, [users, search]);

  // ========================================
  // TABLE COLUMNS
  // ========================================

  const columns = [
    {
      name: "S.No",
      selector: (row) => row.serialNumber,
      sortable: true,
      width: "85px",
    },
    {
      name: "Full Name",
      selector: (row) => row.fullName,
      sortable: true,
      grow: 2,
    },
    {
      name: "Email Address",
      selector: (row) => row.email,
      sortable: true,
      grow: 2,
    },
    {
      name: "Role",
      selector: (row) => row.role,
      sortable: true,
      cell: (row) => (
        <span className={`badge bg-${getRoleColor(row.role)}`}>
          {row.role}
        </span>
      ),
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="d-flex gap-2">
          <Button
            color="primary"
            outline
            className="p-2 rounded-2"
            size="sm"
            onClick={() => openEditModal(row)}
            title="Edit user"
          >
            <FiEdit />
          </Button>

          <Button
            color="danger"
            outline
            size="sm"
            className="p-2 rounded-2"
            onClick={() => handleDelete(getUserId(row))}
            title="Delete user"
          >
            <FiTrash2 />
          </Button>
        </div>
      ),
      width: "120px",
    },
  ];

  const tableData = filteredUsers.map((user, index) => ({
    ...user,
    serialNumber: index + 1,
  }));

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

  // ========================================
  // UI
  // ========================================

  return (
    <AdminLayout>
      <Breadcrumb
        title="Admin User"
        items={[
          { label: "Home", href: "#" },
          { label: "Admin User", href: "#" },
        ]}
      />

      <section className="py-3 py-md-4">
        <Container>
          <Card className="border-0 shadow-sm">
            <CardBody>
              <Row className="align-items-center mb-3 g-3">
                <Col md={6}>
                  <InputGroup style={{ width: "250px" }}>
                    <InputGroupText>
                      <FiSearch />
                    </InputGroupText>

                    <Input
                      placeholder="Search by name, email or role..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </InputGroup>
                </Col>

                <Col md={6} className="text-md-end">
                  <Button
                    color="primary"
                    onClick={openAddModal}
                  >
                    <FiPlus className="me-2" />
                    Add Admin User
                  </Button>
                </Col>
              </Row>

              <DataTable
                columns={columns}
                data={tableData}
                customStyles={customStyles}
                progressPending={loading}
                pagination
                paginationPerPage={10}
                paginationRowsPerPageOptions={[10, 25, 50, 100]}
                highlightOnHover
                striped
                responsive
                persistTableHead
                defaultSortFieldId={1}
                noDataComponent={
                  <div className="py-4 text-muted">
                    No admin users found.
                  </div>
                }
              />
            </CardBody>
          </Card>
        </Container>
      </section>

      {/* ========================================
          ADD / EDIT ADMIN USER MODAL
      ======================================== */}

      <Modal
        isOpen={modal}
        toggle={closeModal}
        centered
        size="lg"
      >
        <ModalHeader toggle={closeModal}>
          {editingId ? "Edit Admin User" : "Add Admin User"}
        </ModalHeader>

        <Form onSubmit={handleSubmit}>
          <ModalBody>
            <Row>
              <Col md={6}>
                <FormGroup>
                  <Label>
                    Full Name <span className="text-danger">*</span>
                  </Label>

                  <Input
                    type="text"
                    placeholder="Enter full name"
                    value={formData.fullName}
                    maxLength={80}
                    invalid={!!errors.fullName}
                    onChange={(e) =>
                      handleChange("fullName", e.target.value)
                    }
                  />

                  {errors.fullName && (
                    <small className="text-danger">
                      {errors.fullName}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md={6}>
                <FormGroup>
                  <Label>
                    Email <span className="text-danger">*</span>
                  </Label>

                  <Input
                    type="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    maxLength={200}
                    invalid={!!errors.email}
                    onChange={(e) =>
                      handleChange("email", e.target.value)
                    }
                  />

                  {errors.email && (
                    <small className="text-danger">
                      {errors.email}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md={6}>
                <FormGroup>
                  <Label>
                    Password{" "}
                    {!editingId && (
                      <span className="text-danger">*</span>
                    )}
                  </Label>

                  <InputGroup>
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder={
                        editingId
                          ? "Enter new password (optional)"
                          : "Enter password"
                      }
                      value={formData.password}
                      invalid={!!errors.password}
                      onChange={(e) =>
                        handleChange("password", e.target.value)
                      }
                    />

                    <InputGroupText
                      role="button"
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                      title={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </InputGroupText>
                  </InputGroup>

                  {errors.password && (
                    <small className="text-danger">
                      {errors.password}
                    </small>
                  )}

                  <small className="text-muted d-block mt-1">
                    At least 8 characters.
                    {editingId &&
                      " Leave blank to keep the existing password."}
                  </small>
                </FormGroup>
              </Col>

              <Col md={6}>
                <FormGroup>
                  <Label>
                    Role <span className="text-danger">*</span>
                  </Label>

                  <Input
                    type="select"
                    value={formData.role}
                    invalid={!!errors.role}
                    onChange={(e) =>
                      handleChange("role", e.target.value)
                    }
                  >
                    {roleOptions.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </Input>

                  {errors.role && (
                    <small className="text-danger">
                      {errors.role}
                    </small>
                  )}
                </FormGroup>
              </Col>
            </Row>
          </ModalBody>

          <ModalFooter>
            <Button
              color="secondary"
              outline
              type="button"
              onClick={closeModal}
              disabled={saving}
            >
              Cancel
            </Button>

            <Button
              color="primary"
              type="submit"
              disabled={saving}
            >
              {saving
                ? "Please wait..."
                : editingId
                  ? "Update User"
                  : "Save User"}
            </Button>
          </ModalFooter>
        </Form>
      </Modal>
    </AdminLayout>
  );
};

export default AdminUserPage;
