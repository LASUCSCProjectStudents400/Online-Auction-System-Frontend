"use client";

import CustomLayout from "@/components/CustomLayout";
import Table from "@/components/Table";
import { useBid } from "@/hooks/useBid";
import Spinner from "@/ui/Spinner";
import React from "react";

const BidHistory = () => {
	const { bidHistory, isLoading, bidHistoryError } = useBid({});

	if (isLoading) return <Spinner />;
	if (bidHistoryError) return <div className="text-red-500 text-center py-10">Error: {bidHistoryError.message}</div>;

	return (
		<CustomLayout>
			<div className="lg:px-20 md:px-10 px-5 pt-32 pb-8">
				<h1 className="text-2xl font-semibold mb-2">
					All your bids &mdash; <span className="text-gray-500">Bid History</span>
				</h1>

				<Table
					data={bidHistory}
					tableColumn={["BIDDER", "EMAIL", "AUCTION ITEM", "BID AMOUNT", "ROLE", "STATUS", "CREATED AT"]}
				/>
			</div>
		</CustomLayout>
	);
};

export default BidHistory;
