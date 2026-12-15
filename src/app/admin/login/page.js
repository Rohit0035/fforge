"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    FaEnvelope,
    FaLock,
    FaArrowRight,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";
import Image from "next/image";
import Logo from "@/assets/images/logo-circle-white.jpg"
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod"
import { usePathname, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { signIn, useSession } from "next-auth/react";
import toast from "react-hot-toast";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(1, "Password is required"),
})

const AdminLoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter()
    const pathname = usePathname();

    const { data: session, status } = useSession();

    useEffect(() => {
        // Wait until NextAuth finishes checking the session
        if (status === "loading") return;

        // Redirect unauthenticated users
        if (status === "authenticated" && session?.user) {
            router.replace("/admin");
            return;
        }

    }, [session, status, pathname, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data) => {
    try {
      const res = await signIn("credentials", {
        identifier: data.email,
        password: data.password,
        role: "admin",
        redirect: false,
      })

      if (res?.ok) {
        toast.success("Logged in successfully")
        router.push("/admin")
      } else {
        toast.error("Invalid email or password")
      }
    } catch (err) {
      console.log(err)
      toast.error("Something went wrong")
    }
  }

    return (
        <section className=" py-0 st-bg">
            <main className="container min-vh-100 d-flex align-items-center justify-content-center py-4 ">
                <div className="row justify-content-center w-100">
                    <div className="col-12 col-lg-10 col-xl-9">
                        <div className="card border-0 shadow rounded-4 overflow-hidden">
                            <div className="row g-0 align-items-center">
                                <div className="col-12 col-md-5 p-4 p-md-4">
                                    <Image
                                        src={Logo}
                                        alt="Alpha Edge IT Services"
                                        width="65"
                                        height="65"
                                        className="rounded-circle mb-3"
                                    />

                                    <h4 className="fw-bold mb-2">
                                        Alpha Edge <span className="text-primary">IT Services</span>
                                    </h4>

                                    <p className=" small mb-0">
                                        Manage your website, products, services and enquiries
                                        from one place.
                                    </p>
                                </div>
                                <div className="col-12 col-md-7 p-4 p-md-4 border-start">
                                    <h4 className="fw-bold mb-1">Admin sign in</h4>

                                    <p className=" small mb-4">
                                        Enter your email and password.
                                    </p>

                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="input-group mb-3">
                                            <span className="input-group-text bg-light border-end-0">
                                                <FaEnvelope className="text-secondary" />
                                            </span>

                                            <input
                                                type="email"
                                                className="form-control bg-light border-start-0 py-2"
                                                placeholder="Admin email"
                                                defaultValue="admin@alphaedgeitservices.co.uk"
                                                autoComplete="username"
                                                {...register('email')}
                                            />
                                        </div>
                                        {errors.email && (<small className="text-danger">{errors.email.message}</small>)}

                                        <div className="input-group mb-3">
                                            <span className="input-group-text bg-light border-end-0">
                                                <FaLock className="text-secondary" />
                                            </span>

                                            <input
                                                type={showPassword ? "text" : "password"}
                                                className="form-control bg-light border-start-0 border-end-0 py-2"
                                                placeholder="Password"
                                                autoComplete="current-password"
                                                {...register('password')}
                                            />

                                            <button
                                                type="button"
                                                className="input-group-text bg-light"
                                                onClick={() => setShowPassword(!showPassword)}
                                                aria-label="Toggle password visibility"
                                            >
                                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                                            </button>
                                        </div>
                                        {errors.password && (<small className="text-danger">{errors.password.message}</small>)}

                                        <button
                                            type="submit"
                                            className="btn btn-warning w-100 py-2 fw-semibold"
                                        >
                                            Sign in <FaArrowRight className="ms-2" />
                                        </button>

                                        <div className="text-center mt-3">
                                            <Link
                                                href="/"
                                                className="small text-secondary text-decoration-none"
                                            >
                                                ← Back to website
                                            </Link>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </section>
    );
};

export default AdminLoginPage;
