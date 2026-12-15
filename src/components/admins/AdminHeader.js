
"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { FaBars, FaGlobe } from "react-icons/fa";

const AdminHeader = ({
  onToggleSidebar,
  onOpenMobileSidebar,
}) => {
  const { data: session, status } = useSession();

  const user = session?.user;

  const userName = user?.fullName || "User";
  const userRole = user?.role || "User";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="nxt-admin-header">
      <div className="nxt-header-main">
        <div className="nxt-header-left">
          <button
            type="button"
            className="nxt-header-icon nxt-desktop-toggle p-0"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            <FaBars />
          </button>

          <button
            type="button"
            className="nxt-header-icon nxt-mobile-toggle p-0"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation"
          >
            <FaBars />
          </button>
        </div>

        <div className="nxt-header-actions">
          <Link
            href="/"
            className="nxt-header-icon p-0"
            aria-label="Visit website"
          >
            <FaGlobe size={18} />
          </Link>

          <Link
            href="/admin/profile"
            className="nxt-header-profile"
            aria-label="User profile"
          >
            <span className="nxt-profile-avatar">
              {status === "loading" ? "..." : initials}
            </span>

            <span className="nxt-profile-info">
              <strong>
                {status === "loading" ? "Loading..." : userName}
              </strong>

              <small>
                {status === "loading" ? "" : userRole}
              </small>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
