"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa";
import { useRouter } from "next/navigation";
import AuthLayout from "@/layout/AuthLayout";
import Link from "next/link";
import toast from "react-hot-toast";
import MiniSpinner from "@/ui/MiniSpinner";
import { Signup } from "@/types/auth.types";
import { APISignup } from "@/http";

const SignupPage = () => {
	const [showPassword, setShowPassword] = useState(true);
	const { register, handleSubmit, formState, reset } = useForm<Signup>();
	const { errors } = formState;
	const router = useRouter();

	const { mutate: signup, isPending: isSigningUp } = useMutation({
		mutationFn: APISignup,
		onSuccess: (data: { status: string; message: string }) => {
			toast.success(data.message);
			router.push("/verify-email");
		},
		onError: (err: AxiosError) => {
			const errorMessage = (err.response?.data as { message: string }).message;
			toast.error(errorMessage);
		},
		onSettled: () => {
			reset();
		},
	});

	const onSubmit = (data: Signup) => {
		if (data.role === "SELLER") {
			signup(data);
		} else {
			signup({ ...data, role: "BIDDER" });
		}
	};

	return (
		<AuthLayout>
			<div className="w-[30rem]">
				<div>
					<h1 className="text-4xl mb-5 font-bold">Signup</h1>
					<p className="mb-8 text-gray-600">
						Already have an account?{" "}
						<Link href="/login" className="text-black hover:underline font-semibold">
							Login
						</Link>
					</p>
				</div>

				<form className="flex flex-col space-y-3" onSubmit={handleSubmit(onSubmit)}>
					<input
						type="text"
						id="name"
						{...register("name", { required: "Full name is required" })}
						className="border-2 rounded-md px-2 py-3 w-full placeholder:text-gray-600 focus-within:border-primary focus-within:outline-none"
						placeholder="Full Name"
					/>
					{errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}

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

					<input
						type="tel"
						id="phone"
						{...register("phone")}
						className="border-2 rounded-md px-2 py-3 w-full placeholder:text-gray-600 focus-within:border-primary focus-within:outline-none"
						placeholder="Phone Number"
					/>
					{errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}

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

					<div className="flex space-x-3">
						<input type="checkbox" id="seller" {...register("role")} value="SELLER" />
						<label htmlFor="seller" className="text-gray-600">
							Sign up as a SELLER
						</label>
					</div>

					<div className="flex space-x-3 pb-2">
						<input type="checkbox" id="agree" />
						<label htmlFor="agree" className="text-gray-600">
							I agree with
							<span className="font-semibold"> Privacy Policy </span>
							and
							<span className="font-semibold"> Terms of Use</span>
						</label>
					</div>

					<button
						className={`bg-primary text-white py-3 font-semibold flex items-center justify-center space-x-2 ${
							isSigningUp && "cursor-not-allowed"
						}`}
					>
						<span>Signup</span>
						{isSigningUp && <MiniSpinner />}
					</button>
				</form>
			</div>
		</AuthLayout>
	);
};

export default SignupPage;
