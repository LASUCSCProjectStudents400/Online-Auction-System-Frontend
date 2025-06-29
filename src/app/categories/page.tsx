"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCategory } from "@/hooks/useCategory";
import { useAuctions } from "@/hooks/useAuction";

import CustomLayout from "@/components/CustomLayout";
import AllProducts from "@/components/AllProducts";
import MiniSpinner from "@/ui/MiniSpinner";
import { AxiosError } from "axios";

const CategoriesPage = () => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const category = searchParams.get("category") || "";

	const { categories, isLoadingCategories, errorCategories } = useCategory();
	const { auctions, isLoadingAuctions, auctionsError } = useAuctions({ categoryName: category });

	return (
		<CustomLayout>
			<div className="flex sm:flex-row flex-col gap-8 pt-36 pb-20 lg:px-20 md:px-10 px-5">
				{/* Sidebar */}
				<div className="bg-blue-100 sm:w-72 w-full h-fit p-3 rounded-md">
					<ul>
						{isLoadingCategories && <MiniSpinner />}
						{errorCategories && (
							<div className="text-red-500 text-center py-10">
								{((errorCategories as AxiosError).response?.data as { message: string }).message || "An error occured"}
							</div>
						)}

						{!isLoadingCategories && !errorCategories && categories?.data.categories && (
							<>
								<li
									className={`py-2 px-3 hover:bg-blue-200 rounded-md cursor-pointer font-medium mb-2 ${
										!searchParams.get("category") && "bg-blue-200"
									}`}
									onClick={() => router.push("/categories")}
								>
									All
								</li>
								{categories.data.categories.map((category) => (
									<li
										key={category.id}
										className={`py-2 px-3 hover:bg-blue-200 rounded-md cursor-pointer font-medium mb-2 ${
											category.name === searchParams.get("category") ? "bg-blue-200" : ""
										}`}
										onClick={() => router.push(`/categories?category=${category.name}`)}
									>
										{category.name}
									</li>
								))}
							</>
						)}
					</ul>
				</div>

				{/* Main Content */}
				<div className="w-full">
					<h1 className="font-semibold text-3xl mb-5">{category || "All Categories"}</h1>

					{isLoadingAuctions && <MiniSpinner />}
					{auctionsError && (
						<div className="text-red-500 text-center py-10">Error loading auctions. Please try again later.</div>
					)}

					{!isLoadingAuctions && auctions && (
						<div className="overflow-y-auto h-[calc(100vh-17.5rem)]">
							<AllProducts auctions={auctions} isLoading={isLoadingAuctions} error={auctionsError} />
						</div>
					)}
				</div>
			</div>
		</CustomLayout>
	);
};

export default CategoriesPage;
