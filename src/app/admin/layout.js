
"use client";

import "@/assets/styles/admin.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/assets/styles/globals.css";
import "@/assets/styles/custom.css";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";

const AdminRootLayout = ({ children }) => {
    const router = useRouter();
    const pathname = usePathname();

    const { data: session, status } = useSession();

    const isLoginPage = pathname === "/admin/login";

    useEffect(() => {
        // Wait until NextAuth finishes checking the session
        if (status === "loading") return;

        // Allow login page without authentication
        if (isLoginPage) return;

        // Redirect unauthenticated users
        if (status === "unauthenticated" || !session?.user) {
            router.replace("/admin/login");
            return;
        }

        // Only admins can access admin pages
        // if (session.user.role !== "admin") {
        //     router.replace("/");
        // }

    }, [session, status, pathname, router, isLoginPage]);

    // Show login page directly
    if (isLoginPage) {
        return children;
    }

    // Show loading screen while checking authentication
    if (status === "loading") {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <h3>Loading...</h3>
            </div>
        );
    }

    // Prevent unauthorized content from rendering
    if (
        status === "unauthenticated" ||
        !session?.user
        // session.user.role !== "admin"
    ) {
        return null;
    }

    return <>{children}</>;
};

export default AdminRootLayout;
