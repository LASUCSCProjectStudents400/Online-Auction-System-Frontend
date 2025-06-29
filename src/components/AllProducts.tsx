"use client";

import React from "react";
import AuctionCardSkeleton from "./AuctionCardSkeleton";
import AuctionCard from "./AuctionCard";
import { AuctionResponse } from "@/types/auction.types";

const AllProducts = ({
	auctions,
	isLoading,
	error,
}: {
	auctions: AuctionResponse;
	isLoading: boolean;
	error: Error | null;
}) => {
	// Number of skeleton cards to show while loading
	const skeletonCount = 3;

	return (
		<div>
			{/* Display error message if there's an error */}
			{error && <div className="text-red-500 text-center py-10">Error loading auctions. Please try again later.</div>}

			{/* Display skeleton cards while loading */}
			{isLoading && (
				<div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4">
					{[...Array(skeletonCount)].map((_, index) => (
						<AuctionCardSkeleton key={index} />
					))}
				</div>
			)}

			{/* Display actual auction cards when data is loaded */}
			{!isLoading && auctions?.data.auctions && (
				<div className="grid xl:grid-cols-3 md:grid-cols-2 gap-4">
					{auctions.data.auctions.map((auction, index) => (
						<AuctionCard key={auction.id} auction={auction} index={index} />
					))}
				</div>
			)}

			{/* Display message if no auctions are available */}
			{!isLoading && auctions?.data.auctions?.length === 0 && (
				<div className="text-gray-500 text-center py-10">No auctions available at the moment.</div>
			)}
		</div>
	);
};

export default AllProducts;
