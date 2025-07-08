"use client";

import React from "react";
import Table from "@/components/Table";

const RecentBids = () => {
	const tableColumns = ["Bidder Name", "Email", "Item", "Bid Amount", "Status", "Date"];

	return (
		<div className="lg:px-20 md:px-10 px-5 pt-10 pb-10">
			<div className="mb-8">
				<h1 className="text-4xl font-bold mb-2">Recent Bids</h1>
				<p className="text-gray-600">Track all bids placed on your auctions</p>
			</div>

			<Table tableColumn={tableColumns} data={{ data: [], status: "success" }} />
		</div>
	);
};

export default RecentBids;
