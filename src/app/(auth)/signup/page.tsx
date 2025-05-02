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
	const { register, handleSubmit, formState } = useForm<Signup>();
	const { errors } = formState;
	const router = useRouter();

	const { mutate: signup, isPending: isSigningUp } = useMutation({
		mutationFn: APISignup,
		onSuccess: () => {
			toast.success("Signup successful");
			router.push("/");
		},
		onError: (err: AxiosError) => {
			const errorMessage = (err.response?.data as { message: string }).message;
			toast.error(errorMessage);
		},
	});

	const onSubmit = (data: Signup) => {
		signup(data);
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
						className="border px-2 py-3 w-full placeholder:text-gray-600 focus-within:border-black focus-within:outline-none"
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
						className="border px-2 py-3 w-full placeholder:text-gray-600 focus-within:border-black focus-within:outline-none"
						placeholder="Email"
					/>
					{errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}

					<div className="border flex items-center focus-within:border-black">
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
							className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:border-black focus-within:outline-none"
							placeholder="Password"
						/>
						<span onClick={() => setShowPassword((show) => !show)} className="px-3 cursor-pointer">
							{showPassword ? <FaRegEyeSlash size={25} /> : <MdOutlineRemoveRedEye size={25} />}
						</span>
					</div>

					{errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}

					<div className="flex space-x-3 py-2">
						<input type="checkbox" id="agree" />
						<label htmlFor="agree" className="text-gray-600">
							I agree with
							<span className="font-semibold"> Privacy Policy </span>
							and
							<span className="font-semibold"> Terms of Use</span>
						</label>
					</div>
					<button
						className={`bg-black text-white py-3 font-semibold flex items-center justify-center ${
							isSigningUp && "cursor-not-allowed"
						}`}
					>
						{isSigningUp ? <MiniSpinner /> : "Sign Up"}
					</button>
				</form>
			</div>
		</AuthLayout>
	);
};

export default SignupPage;
