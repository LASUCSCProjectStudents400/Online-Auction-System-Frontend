"use client";

import React from "react";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import dynamic from "next/dynamic";

import { CreateAuction } from "@/types/auction.types";
import { APICreateAuction } from "@/http";
import { useCategory } from "@/hooks/useCategory";

import CustomLayout from "@/components/CustomLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import MiniSpinner from "@/ui/MiniSpinner";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css";

const modules = {
	toolbar: [
		[{ header: "1" }, { header: "2" }, { font: [] }],
		["bold", "italic", "underline", "strike", "blockquote"],
		[{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
		// ["link", "image"],
		// ["clean"],
	],
};

const CreateAuctionPage = () => {
	const router = useRouter();
	const { categories, isLoadingCategories } = useCategory();
	const [description, setDescription] = React.useState("");

	const { register, handleSubmit, formState, watch } = useForm<CreateAuction>();
	const { errors } = formState;

	// Watch start time to set minimum end time
	const startTime = watch("startTime");

	const { mutate: createAuction, isPending: isCreatingAuction } = useMutation({
		mutationFn: APICreateAuction,
		onSuccess: () => {
			toast.success("Auction created successfully");
			router.push("/auctions");
		},
		onError: (err: AxiosError) => {
			const errorMessage = (err.response?.data as { message: string }).message;
			toast.error(errorMessage);
		},
	});

	function onSubmit(data: CreateAuction) {
		const formData = new FormData();
		formData.append("title", data.title);
		formData.append("categoryId", data.categoryId);
		formData.append("description", description);
		formData.append("startingPrice", data.startingPrice.toString());
		formData.append("startTime", data.startTime);
		formData.append("endTime", data.endTime);

		if (data.image && data.image.length > 0) {
			formData.append("image", data.image[0], data.image[0].name);
		}

		createAuction(formData);
	}

	// Get current date in YYYY-MM-DDTHH:MM format for datetime-local input
	const getCurrentDateTime = () => {
		const now = new Date();
		const year = now.getFullYear();
		const month = String(now.getMonth() + 1).padStart(2, "0");
		const day = String(now.getDate()).padStart(2, "0");
		const hours = String(now.getHours()).padStart(2, "0");
		const minutes = String(now.getMinutes()).padStart(2, "0");
		return `${year}-${month}-${day}T${hours}:${minutes}`;
	};

	return (
		<CustomLayout>
			<ProtectedRoute>
				<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
					<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
						{/* Header Section */}
						<div className="text-center mb-12 mt-20">
							<h1 className="text-4xl font-bold text-gray-900 mb-4">Create New Auction</h1>
							<p className="text-lg text-gray-600 max-w-2xl mx-auto">
								List your item and let bidders compete for the best price. Fill in all the details below to get started.
							</p>
						</div>

						{/* Form Card */}
						<div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
							<div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
								<h2 className="text-2xl font-semibold text-white">Auction Details</h2>
								<p className="text-blue-100 mt-1">Complete all fields to create your auction</p>
							</div>

							<form className="p-8 space-y-8" onSubmit={handleSubmit(onSubmit)}>
								{/* Basic Information Section */}
								<div className="space-y-6">
									<h3 className="text-xl font-semibold text-gray-800 border-b border-gray-200 pb-2">
										Basic Information
									</h3>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										{/* Title */}
										<div className="md:col-span-2">
											<label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
												Auction Title *
											</label>
											<input
												type="text"
												placeholder="Enter a compelling title for your auction"
												id="title"
												className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900 placeholder-gray-500"
												{...register("title", { required: "Title is required" })}
											/>
											{errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
										</div>

										{/* Category */}
										<div>
											<label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 mb-2">
												Category *
											</label>
											{isLoadingCategories ? (
												<div className="flex items-center justify-center py-4 border border-gray-300 rounded-lg">
													<MiniSpinner />
													<span className="ml-2 text-gray-500">Loading categories...</span>
												</div>
											) : (
												<select
													id="categoryId"
													{...register("categoryId", { required: "Category is required" })}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white text-gray-900"
												>
													<option value="">Select a category</option>
													{categories?.data.categories.map((category) => (
														<option key={category.id} value={category.id}>
															{category.name}
														</option>
													))}
												</select>
											)}
											{errors.categoryId && <p className="mt-1 text-sm text-red-600">{errors.categoryId.message}</p>}
										</div>

										{/* Starting Price */}
										<div>
											<label htmlFor="startingPrice" className="block text-sm font-medium text-gray-700 mb-2">
												Starting Price (₦) *
											</label>
											<input
												type="number"
												step="0.01"
												min="0.01"
												placeholder="0.00"
												id="startingPrice"
												className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900 placeholder-gray-500"
												{...register("startingPrice", {
													required: "Starting price is required",
													min: { value: 0.01, message: "Starting price must be at least $0.01" },
													valueAsNumber: true,
												})}
											/>
											{errors.startingPrice && (
												<p className="mt-1 text-sm text-red-600">{errors.startingPrice.message}</p>
											)}
										</div>
									</div>
								</div>

								{/* Timing Section */}
								<div className="space-y-6">
									<h3 className="text-xl font-semibold text-gray-800 border-b border-gray-200 pb-2">Auction Timing</h3>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										{/* Start Time */}
										<div>
											<label htmlFor="startTime" className="block text-sm font-medium text-gray-700 mb-2">
												Start Time *
											</label>
											<input
												type="datetime-local"
												id="startTime"
												min={getCurrentDateTime()}
												className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900"
												{...register("startTime", {
													required: "Start time is required",
													validate: (value) => {
														const startDate = new Date(value);
														const now = new Date();
														if (startDate <= now) {
															return "Start time must be in the future";
														}
														return true;
													},
												})}
											/>
											{errors.startTime && <p className="mt-1 text-sm text-red-600">{errors.startTime.message}</p>}
										</div>

										{/* End Time */}
										<div>
											<label htmlFor="endTime" className="block text-sm font-medium text-gray-700 mb-2">
												End Time *
											</label>
											<input
												type="datetime-local"
												id="endTime"
												className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900"
												{...register("endTime", {
													required: "End time is required",
													validate: (value) => {
														if (!startTime) return true;
														const endDate = new Date(value);
														const startDate = new Date(startTime);
														if (endDate <= startDate) {
															return "End time must be after start time";
														}
														return true;
													},
												})}
											/>
											{errors.endTime && <p className="mt-1 text-sm text-red-600">{errors.endTime.message}</p>}
										</div>
									</div>
								</div>

								{/* Description Section */}
								<div className="space-y-6">
									<h3 className="text-xl font-semibold text-gray-800 border-b border-gray-200 pb-2">
										Description & Media
									</h3>

									<div>
										<label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
										<div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all duration-200">
											<ReactQuill
												modules={modules}
												placeholder="Describe your item in detail. Include condition, specifications, and any other relevant information..."
												id="description"
												value={description}
												onChange={(e) => setDescription(e)}
												className="bg-white"
											/>
										</div>
										{!description && <p className="mt-1 text-sm text-red-600">Description is required</p>}
									</div>

									{/* Image Upload */}
									<div>
										<label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
											Cover Image *
										</label>
										<div className="relative">
											<input
												type="file"
												accept="image/*"
												className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-colors duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
												id="image"
												{...register("image", { required: "Cover image is required" })}
											/>
										</div>
										{errors.image && <p className="mt-1 text-sm text-red-600">{errors.image.message}</p>}
										<p className="mt-1 text-sm text-gray-500">
											Upload a high-quality image that represents your auction item. Supported formats: JPG, PNG, GIF
										</p>
									</div>
								</div>

								{/* Submit Button */}
								<div className="pt-6 border-t border-gray-200">
									<button
										type="submit"
										className={`w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-105 flex items-center justify-center gap-3 ${
											isCreatingAuction || !description ? "opacity-50 cursor-not-allowed transform-none" : ""
										}`}
										disabled={isCreatingAuction || !description}
									>
										{isCreatingAuction ? (
											<>
												<MiniSpinner />
												<span>Creating Auction...</span>
											</>
										) : (
											<>
												<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M12 6v6m0 0v6m0-6h6m-6 0H6"
													/>
												</svg>
												<span>Create Auction</span>
											</>
										)}
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</ProtectedRoute>
		</CustomLayout>
	);
};

export default CreateAuctionPage;
