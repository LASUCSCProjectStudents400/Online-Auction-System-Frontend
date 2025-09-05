"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { FaRegEyeSlash } from "react-icons/fa";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthLayout from "@/layout/AuthLayout";
import toast from "react-hot-toast";
import { APILogin } from "@/http";
import { Login, User } from "@/types/auth.types";
import MiniSpinner from "@/ui/MiniSpinner";
import { setCookie } from "cookies-next";
import { TOKEN_COOKIE_CONFIG } from "@/lib/token";

const SellerLogin = ({ searchParams }: { searchParams: { redirect?: string } }) => {
	const [showPassword, setShowPassword] = useState(true);
	const { register, handleSubmit, formState } = useForm<Login>();
	const { errors } = formState;
	const router = useRouter();
	const redirect = searchParams.redirect || "/seller";

	const { mutate: login, isPending: isLoggingIn } = useMutation({
		mutationFn: APILogin,
		onSuccess: (data: { status: string; token: string; user: User }) => {
			// Set cookie only if the user is a SELLER
			if (data.user.role !== "SELLER") {
				toast.error("This account is not a seller account, please login with a seller account.");
				return;
			}

			setCookie("token", data.token, { ...TOKEN_COOKIE_CONFIG });
			toast.success("Login successful");

			router.push(redirect as string);
		},
		onError: (err: AxiosError) => {
			const errorMessage = (err.response?.data as { message: string }).message;
			toast.error(errorMessage);
		},
	});

	const onSubmit = (data: Login) => {
		login(data);
	};

	return (
		<AuthLayout>
			<div className="w-[30rem]">
				<div>
					<h1 className="text-4xl mb-5 font-bold">Seller Login</h1>
					<p className="mb-8 text-gray-600">
						Don&apos;t have an account yet?{" "}
						<Link href="/seller/signup" className="text-black hover:underline font-semibold">
							Signup
						</Link>
					</p>
				</div>

				<form className="flex flex-col space-y-3" onSubmit={handleSubmit(onSubmit)}>
					<input
						type="email"
						id="email"
						{...register("email", {
							required: "Email is required",
							pattern: /^\S+@\S+$/i,
						})}
						className="border-2 rounded-md px-2 py-3 w-full placeholder:text-gray-600 focus-within:border-primary focus-within:outline-none"
						placeholder="Email"
					/>
					{errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
					<div className="border-2 rounded-md flex items-center focus-within:border-primary">
						<input
							type={showPassword ? "password" : "text"}
							id="password"
							{...register("password", {
								required: "Password is required",
								minLength: {
									value: 8,
									message: "Password must be at least 8 characters",
								},
							})}
							className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:border-primary focus-within:outline-none"
							placeholder="Password"
						/>
						<span onClick={() => setShowPassword((show) => !show)} className="px-3 cursor-pointer">
							{showPassword ? <FaRegEyeSlash size={25} /> : <MdOutlineRemoveRedEye size={25} />}
						</span>
					</div>
					{errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}

					<div className="flex items-center justify-between py-3">
						<div className="flex space-x-3">
							<input type="checkbox" id="rememberMe" />
							<label htmlFor="rememberMe" className="text-gray=-600">
								Remember me
							</label>
						</div>

						<Link href="/forgot-password" className="font-semibold">
							Forgot Password?
						</Link>
					</div>

					<button
						className={`bg-primary text-white py-3 font-semibold flex items-center justify-center space-x-2 ${
							isLoggingIn && "cursor-not-allowed"
						}`}
					>
						<span>Login</span>
						{isLoggingIn && <MiniSpinner />}
					</button>

					<p className="mb-8 text-gray-600">
						Are you a Bidder?{" "}
						<Link href="/login" className="text-black hover:underline font-semibold">
							Login here
						</Link>
					</p>
				</form>
			</div>
		</AuthLayout>
	);
};

export default SellerLogin;
