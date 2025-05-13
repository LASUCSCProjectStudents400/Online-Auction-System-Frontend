import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { UpdatePassword } from "@/types/auth.types";
import MiniSpinner from "@/ui/MiniSpinner";
import { useForm } from "react-hook-form";
import { FaRegEyeSlash } from "react-icons/fa6";
import { MdOutlineRemoveRedEye } from "react-icons/md";

const ChangePassword = () => {
	const [showPassword, setShowPassword] = React.useState(true);
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<UpdatePassword>();
	const { updatePassword, isUpdatingPassword } = useAuth({ reset });

	function onSubmit(data: UpdatePassword) {
		updatePassword(data);
	}

	return (
		<div>
			<h1 className="text-2xl font-semibold mb-5">Update Password</h1>

			<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
				<div className="border-2 rounded-md flex items-center focus-within:border-primary overflow-hidden sm:max-w-2xl w-full mb-3">
					<input
						type={showPassword ? "password" : "text"}
						id="currentPassword"
						{...register("currentPassword", {
							required: "current passsord is required",
							minLength: {
								value: 8,
								message: "Current passsord must be at least 8 characters",
							},
						})}
						className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:outline-none"
						placeholder="Current passsord"
					/>
					<span onClick={() => setShowPassword((show) => !show)} className="px-3 cursor-pointer">
						{showPassword ? <FaRegEyeSlash size={25} /> : <MdOutlineRemoveRedEye size={25} />}
					</span>
				</div>
				{errors.currentPassword && <span className="text-red-500 text-sm mb-5">{errors.currentPassword.message}</span>}

				<div className="border-2 rounded-md flex items-center focus-within:border-primary overflow-hidden sm:max-w-2xl w-full">
					<input
						type={showPassword ? "password" : "text"}
						id="newPassword"
						{...register("newPassword", {
							required: "new passsord is required",
							minLength: {
								value: 8,
								message: "New passsord must be at least 8 characters",
							},
						})}
						className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:outline-none"
						placeholder="New passsord"
					/>
					<span onClick={() => setShowPassword((show) => !show)} className="px-3 cursor-pointer">
						{showPassword ? <FaRegEyeSlash size={25} /> : <MdOutlineRemoveRedEye size={25} />}
					</span>
				</div>
				{errors.newPassword && <span className="text-red-500 text-sm mb-5">{errors.newPassword.message}</span>}

				<button
					className={`bg-primary text-white py-3 px-10 mt-5 rounded-md font-semibold flex items-center justify-center space-x-2 self-start ${
						isUpdatingPassword && "cursor-not-allowed"
					}`}
					disabled={isUpdatingPassword}
				>
					<span>Update Password</span>
					{isUpdatingPassword && <MiniSpinner />}
				</button>
			</form>
		</div>
	);
};

export default ChangePassword;
