"use client";
import Link from "next/link";
import { useAuctions } from "@/hooks/useAuction";
import AuctionCard from "./AuctionCard";
import AuctionCardSkeleton from "./AuctionCardSkeleton";

const Products = () => {
	const { auctions, isLoadingAuctions, auctionsError } = useAuctions();

	// Number of skeleton cards to show while loading
	const skeletonCount = 3;

	return (
		<div className="lg:px-20 md:px-10 px-5 mt-10">
			<div className="flex items-center justify-between mb-10">
				<div>
					<h1 className="md:text-4xl text-3xl font-bold mb-2">Products</h1>
					<p className="text-lg font-medium max-w-[30rem]">
						Browse our most sought-after auctions and make your collection richer and more remarkable.
					</p>
				</div>
				<Link href="/auctions" className="border border-primary rounded-md py-2 px-5 text-primary font-medium">
					Browse All
				</Link>
			</div>

			{/* Display error message if there's an error */}
			{auctionsError && (
				<div className="text-red-500 text-center py-10">Error loading auctions. Please try again later.</div>
			)}

			{/* Display skeleton cards while loading */}
			{isLoadingAuctions && (
				<div className="flex gap-8">
					{[...Array(skeletonCount)].map((_, index) => (
						<AuctionCardSkeleton key={index} />
					))}
				</div>
			)}

			{/* Display actual auction cards when data is loaded */}
			{!isLoadingAuctions && auctions?.data.auctions && (
				<div className="flex gap-8">
					{auctions.data.auctions.map((auction) => (
						<AuctionCard key={auction.id} auction={auction} />
					))}
				</div>
			)}

			{/* Display message if no auctions are available */}
			{!isLoadingAuctions && auctions?.data.auctions?.length === 0 && (
				<div className="text-gray-500 text-center py-10">No auctions available at the moment.</div>
			)}
		</div>
	);
};

export default Products;
