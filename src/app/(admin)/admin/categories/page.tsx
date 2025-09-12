"use client";

import React from "react";
import ModalComponent from "@/components/Modal";
import { useCategory } from "@/hooks/useCategory";
import { formatDateToISO } from "@/utils";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import MiniSpinner from "@/ui/MiniSpinner";

const Categories = () => {
	const { categories, createCategory, isCreatingCategory, deleteCategory, isDeletingCategory } = useCategory();
	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm<{ name: string }>();

	function onSubmit(data: { name: string }) {
		const { name } = data;
		createCategory({ name });
	}

	return (
		<div className="p-6 space-y-6">
			{/* Header + Add Button */}
			<div className="flex items-center justify-between">
				<h2 className="text-2xl font-bold w-full">Categories</h2>

				<ModalComponent
					modalOpenTitle="AddCategory"
					modalTitle="Add New Category"
					isLoading={isCreatingCategory}
					onSubmit={handleSubmit(onSubmit)}
					modalBody={
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
							<input
								type="text"
								id="name"
								className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
								{...register("name", { required: "Name is required" })}
								placeholder="Category Name"
							/>
							{errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
						</form>
					}
				/>
			</div>

			{/* Table */}
			<div className="overflow-x-auto rounded-lg shadow border border-gray-200">
				<table className="w-full border-collapse">
					<thead>
						<tr className="bg-gray-100 text-left text-sm uppercase tracking-wider">
							<th className="px-4 py-3 border-b">#</th>
							<th className="px-4 py-3 border-b">Name</th>
							<th className="px-4 py-3 border-b">Created At</th>
							<th className="px-4 py-3 border-b text-right">Actions</th>
						</tr>
					</thead>
					<tbody>
						{categories?.data.categories.map((category, index) => (
							<tr key={category.id} className="hover:bg-gray-50">
								<td className="px-4 py-3 border-b">{index + 1}</td>
								<td className="px-4 py-3 border-b font-medium">{category.name}</td>
								<td className="px-4 py-3 border-b">{formatDateToISO(category.createdAt)}</td>
								<td className="px-4 py-3 border-b text-right">
									<button className="mr-4">
										<FaEdit />
									</button>
									<button className="mr-4" onClick={() => deleteCategory(category.id)}>
										{isDeletingCategory ? <MiniSpinner /> : <FaTrash />}
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default Categories;
