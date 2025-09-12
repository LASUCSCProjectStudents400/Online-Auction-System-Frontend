"use client";

import React from "react";
import { useAuctions } from "@/hooks/useAuction";
import AuctionCard from "@/components/AuctionCard";
import AuctionCardSkeleton from "@/components/AuctionCardSkeleton";
import { useUser } from "@/hooks/useUser";

const YourAuctions = () => {
	const { user } = useUser();
	const sellerId = user?.data.user.id || "";
	const { auctions, isLoadingAuctions } = useAuctions({ sellerId });

	return (
		<div className="px-5 pt-10 pb-10">
			<div className="mb-8">
				<h1 className="text-4xl font-bold mb-2">Your Auctions</h1>
				<p className="text-gray-600">Manage and monitor all your auction listings</p>
			</div>

			{isLoadingAuctions ? (
				<div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4">
					{[1, 2, 3].map((_, index) => (
						<AuctionCardSkeleton key={index} />
					))}
				</div>
			) : (
				<div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4">
					{auctions?.data.auctions.map((auction, index) => (
						<AuctionCard key={auction.id} auction={auction} index={index} isSeller={true} />
					))}
				</div>
			)}
		</div>
	);
};

export default YourAuctions;
