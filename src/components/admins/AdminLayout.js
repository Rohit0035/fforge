"use client";

import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";

const AdminLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileSidebar = () => setMobileOpen(false);

  return (
    <div
      className={`nxt-admin-shell ${
        collapsed ? "nxt-sidebar-collapsed" : ""
      }`}
    >
      <AdminSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={closeMobileSidebar}
      />

      {mobileOpen && (
        <button
          type="button"
          className="nxt-sidebar-backdrop"
          aria-label="Close navigation"
          onClick={closeMobileSidebar}
        />
      )}

      <div className="nxt-admin-workspace">
        <AdminHeader
          onToggleSidebar={() => setCollapsed((value) => !value)}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />

        <main className="nxt-admin-content">
          <div className="nxt-content-inner p-0">{children}</div>
        </main>

        <AdminFooter />
      </div>
    </div>
  );
};

export default AdminLayout;