"use client";

import { useAuth } from "@/hooks/useAuth";
import AuthLayout from "@/layout/AuthLayout";
import MiniSpinner from "@/ui/MiniSpinner";
import Link from "next/link";
import { useForm } from "react-hook-form";

const ForgotPasswordPage = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<{ email: string }>();
	const { forgotPassword, isPendingForgotPassword } = useAuth({ reset });

	const onSubmit = (data: { email: string }) => {
		forgotPassword(data.email);
	};

	return (
		<AuthLayout>
			<div className="w-[30rem]">
				<div>
					<h1 className="text-4xl mb-5 font-bold">Forgot Password</h1>
					<div className=" text-gray-600 mb-8">
						<span>Enter your email to reset your password or </span>

						<Link href="/login" className="font-semibold text-right underline text-black">
							Login
						</Link>
					</div>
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

					<button
						className={`bg-primary text-white py-3 font-semibold flex items-center justify-center space-x-2 ${
							isPendingForgotPassword && "cursor-not-allowed opacity-60"
						}`}
					>
						{isPendingForgotPassword ? <MiniSpinner /> : "Submit"}
					</button>
				</form>
			</div>
		</AuthLayout>
	);
};

export default ForgotPasswordPage;
