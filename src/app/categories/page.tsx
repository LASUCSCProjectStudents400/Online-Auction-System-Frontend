"use client";

import React from "react";
import CustomLayout from "@/components/CustomLayout";
import { useCategory } from "@/hooks/useCategory";
import AllProducts from "@/components/AllProducts";
import MiniSpinner from "@/ui/MiniSpinner";

const CategoriesPage = () => {
	const { categories, isLoadingCategories, errorCategories } = useCategory();
	const [category, setCategory] = React.useState<string | null>(null);

	return (
		<CustomLayout>
			<div className="flex sm:flex-row flex-col gap-8 pt-36 pb-20 lg:px-20 md:px-10 px-5">
				<div className="bg-blue-100 sm:w-72 w-full h-fit p-3 rounded-md">
					<ul>
						{isLoadingCategories && <MiniSpinner />}
						{errorCategories && (
							<div className="text-red-500 text-center py-10">Error loading categories. Please try again later.</div>
						)}

						{!isLoadingCategories && !errorCategories && categories?.data.categories && (
							<>
								<li className="font-bold text-lg py-2 px-3">All Categories</li>

								<li
									className="py-2 px-3 hover:bg-blue-200 rounded-md cursor-pointer font-medium"
									onClick={() => setCategory(null)}
								>
									All
								</li>
								{categories.data.categories.map((category) => (
									<li
										key={category.id}
										className="py-2 px-3 hover:bg-blue-200 rounded-md cursor-pointer font-medium"
										onClick={() => setCategory(category.name)}
									>
										{category.name}
									</li>
								))}
							</>
						)}
					</ul>
				</div>

				<div className="w-full">
					<h1 className="font-semibold text-3xl mb-5">{category ?? "All"}</h1>
					<AllProducts />
				</div>
			</div>
		</CustomLayout>
	);
};

export default CategoriesPage;
