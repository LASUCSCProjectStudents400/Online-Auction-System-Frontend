"use client";

import { useAuctions } from "@/hooks/useAuction";
import AuctionCardSkeleton from "@/components/AuctionCardSkeleton";
import AuctionCard from "@/components/AuctionCard";
import CustomLayout from "@/components/CustomLayout";

const AuctionsPage = () => {
	const { auctions, isLoadingAuctions, auctionsError } = useAuctions({});

	// Number of skeleton cards to show while loading
	const skeletonCount = 3;

	return (
		<CustomLayout>
			<div className="lg:px-20 md:px-10 px-5 pt-32 pb-8">
				<h1 className="lg:text-5xl md:text-4xl text-3xl font-bold">All Products</h1>
				{/* Display error message if there's an error */}
				{auctionsError && (
					<div className="text-red-500 text-center py-10">Error loading auctions. Please try again later.</div>
				)}

				{/* Display skeleton cards while loading */}
				{isLoadingAuctions && (
					<div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4">
						{[...Array(skeletonCount)].map((_, index) => (
							<AuctionCardSkeleton key={index} />
						))}
					</div>
				)}

				{/* Display actual auction cards when data is loaded */}
				{!isLoadingAuctions && !auctionsError && auctions?.data.auctions && (
					<div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4 pt-10">
						{auctions.data.auctions.map((auction, index) => (
							<AuctionCard key={auction.id} auction={auction} index={index} />
						))}
					</div>
				)}

				{/* Display message if no auctions are available */}
				{!isLoadingAuctions && auctions?.data.auctions?.length === 0 && (
					<div className="text-gray-500 text-center py-10">No auctions available at the moment.</div>
				)}
			</div>
		</CustomLayout>
	);
};

export default AuctionsPage;
