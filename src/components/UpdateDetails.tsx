import React, { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { UpdateUser } from "@/types/auth.types";
import MiniSpinner from "@/ui/MiniSpinner";
import { useForm } from "react-hook-form";
import { useUser } from "@/hooks/useUser";

const UpdateDetails = () => {
	const { user } = useUser();
	const {
		register,
		handleSubmit,
		reset,
		formState: { isDirty },
	} = useForm<UpdateUser>();
	const { updateMe, isUpdatingMe } = useAuth({ reset });
	const userData = user?.data.user;

	// Set default values when userData is available
	useEffect(() => {
		if (userData) {
			reset({
				name: userData.name || "",
				email: userData.email || "",
				phone: userData.phone || "",
			});
		}
	}, [userData, reset]);

	function onSubmit(data: UpdateUser) {
		// Only send fields that have actually changed
		const changedFields: Partial<UpdateUser> = {};

		if (data.name !== userData?.name) {
			changedFields.name = data.name;
		}
		if (data.phone !== userData?.phone) {
			changedFields.phone = data.phone;
		}
		// Note: Email is disabled, so we don't include it

		console.log("Changed fields:", changedFields);

		// Only make API call if there are actual changes
		if (Object.keys(changedFields).length > 0) {
			updateMe(changedFields);
		}
	}

	return (
		<div className="mb-10">
			<h1 className="text-2xl mb-5 font-medium">User Details</h1>
			<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
				<div>
					<label htmlFor="name" className="font-medium text-lg">
						Name
					</label>
					<div className="border-2 rounded-md gap-2 focus-within:border-primary overflow-hidden sm:max-w-2xl w-full mb-3 mt-2">
						<input
							type="text"
							id="name"
							{...register("name")}
							className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:outline-none"
							placeholder="Enter your name"
						/>
					</div>
				</div>
				<div>
					<label htmlFor="email" className="font-medium text-lg">
						Email
					</label>
					<div className="border-2 rounded-md gap-2 focus-within:border-primary overflow-hidden sm:max-w-2xl w-full mt-2">
						<input
							type="email"
							id="email"
							{...register("email")}
							className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
							disabled
						/>
					</div>
					<p className="text-sm text-gray-500 mb-4 mt-2">Contact support to change your email</p>
				</div>
				<div>
					<label htmlFor="phone" className="font-medium text-lg">
						Phone Number
					</label>
					<div className="border-2 rounded-md gap-2 focus-within:border-primary overflow-hidden sm:max-w-2xl w-full mb-3 mt-2">
						<input
							type="tel"
							id="phone"
							{...register("phone")}
							className="px-2 py-3 w-full placeholder:text-gray-600 focus-within:outline-none"
							placeholder="Enter your phone number"
						/>
					</div>
				</div>
				<button
					type="submit"
					className={`bg-primary text-white py-2 px-10 rounded-md font-semibold flex items-center justify-center space-x-2 self-start ${
						(isUpdatingMe || !isDirty) && "cursor-not-allowed opacity-50"
					}`}
					disabled={isUpdatingMe || !isDirty}
				>
					<span>Update Details</span>
					{isUpdatingMe && <MiniSpinner />}
				</button>
			</form>
		</div>
	);
};

export default UpdateDetails;
