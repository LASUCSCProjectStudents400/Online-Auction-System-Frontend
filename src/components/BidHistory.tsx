import React from "react";
import { useBid } from "@/hooks/useBid";
import Spinner from "@/ui/Spinner";
import Table from "./Table";

export default function BidHistory({ auctionId, auctionTitle }: { auctionId: string; auctionTitle: string }) {
	const { bidHistoryByAuctionId, bidHistoryErrorByAuctionId, isLoading } = useBid({ auctionId: { auctionId } });

	if (isLoading) return <Spinner />;
	if (bidHistoryErrorByAuctionId)
		return <div className="text-red-500 text-center py-10">Error: {bidHistoryErrorByAuctionId.message}</div>;

	return (
		<div className="flex flex-col gap-3 lg:px-20 md:px-10 px-5 bg-blue-50 py-10">
			<h1 className="text-2xl font-semibold mb-2">
				Bid History &mdash; <span className="text-gray-500">{auctionTitle}</span>
			</h1>

			<Table
				data={bidHistoryByAuctionId}
				tableColumn={["BIDDER", "EMAIL", "AUCTION ITEM", "BID AMOUNT", "ROLE", "STATUS", "CREATED AT"]}
			/>
		</div>
	);
}
