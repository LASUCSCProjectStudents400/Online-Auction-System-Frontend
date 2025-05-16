"use client";
import { useForm } from "react-hook-form";
import { FaRegEyeSlash } from "react-icons/fa";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import AuthLayout from "@/layout/AuthLayout";
import { useSearchParams } from "next/navigation";
import MiniSpinner from "@/ui/MiniSpinner";

const ResetPasswordPage = () => {
	const searchParams = useSearchParams();
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<{ password: string }>();
	const { resetPassword, isPendingResetPassword } = useAuth({ reset });
	const [showPassword, setShowPassword] = useState(true);
	const resetToken = searchParams.get("resetToken");

	const onSubmit = (data: { password: string }) => {
		resetPassword({ password: data.password, resetToken: resetToken || "" });
	};

	return (
		<AuthLayout>
			<div className="w-[30rem]">
				<h1 className="text-4xl mb-5 font-bold">Reset Password</h1>

				<form className="flex flex-col space-y-3" onSubmit={handleSubmit(onSubmit)}>
					<div className="border-2 rounded-md flex items-center focus-within:border-primary overflow-hidden">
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
							className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:outline-none"
							placeholder="Password"
						/>
						<span onClick={() => setShowPassword((show) => !show)} className="px-3 cursor-pointer">
							{showPassword ? <FaRegEyeSlash size={25} /> : <MdOutlineRemoveRedEye size={25} />}
						</span>
					</div>
					{errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
					<button
						className={`bg-primary text-white py-3 font-semibold flex items-center justify-center space-x-2 ${
							isPendingResetPassword && "cursor-not-allowed opacity-60"
						}`}
					>
						{isPendingResetPassword ? <MiniSpinner /> : "Submit"}
					</button>
				</form>
			</div>
		</AuthLayout>
	);
};

export default ResetPasswordPage;
