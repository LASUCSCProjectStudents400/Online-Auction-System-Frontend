"use client";

import React from "react";
// import Table from "@/components/Table";
import { useBid } from "@/hooks/useBid";
import { BidHistoryResponse } from "@/types/bid.types";
import { formatDate } from "@/utils";

const RecentBids = () => {
	const { allBids } = useBid({});

	const tableColumns = ["BIDDER", "EMAIL", "AUCTION ITEM", "BID AMOUNT", "ROLE", "STATUS", "CREATED AT"];

	return (
		<div className="px-5 pt-10 pb-10">
			<div className="mb-8">
				<h1 className="text-4xl font-bold mb-2">Recent Bids</h1>
				<p className="text-gray-600">Track all bids placed on your auctions</p>
			</div>

			<Table tableColumn={tableColumns} data={allBids} />
		</div>
	);
};

export default RecentBids;

interface TableProps {
	tableColumn: string[];
	data: BidHistoryResponse | undefined;
}

const Table = ({ tableColumn, data }: TableProps) => {
	return (
		<div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
			<table className="w-full text-left border-collapse">
				<thead className="bg-gray-100 text-gray-700 text-sm">
					<tr>
						{tableColumn.map((col, idx) => (
							<th key={idx} className="px-4 py-2 border-b whitespace-nowrap">
								{col}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{data && data.data.length > 0 ? (
						data.data.map((bid, rowIndex) => (
							<tr key={rowIndex} className="hover:bg-gray-50 transition-colors whitespace-nowrap">
								<td className="px-4 py-2 border-b">{bid.user.name}</td>
								<td className="px-4 py-2 border-b">{bid.user.email}</td>
								<td className="px-4 py-2 border-b">{bid.auction.title}</td>
								<td className="px-4 py-2 border-b font-semibold text-blue-600">{bid.amount}</td>
								<td className="px-4 py-2 border-b">{bid.user.role}</td>
								<td className="px-4 py-2 border-b">
									{bid.auction.status === "LIVE" ? (
										<span className="text-green-600 font-medium">LIVE</span>
									) : bid.auction.status === "ENDED" ? (
										<span className="text-red-600 font-medium">ENDED</span>
									) : (
										<span className="text-yellow-600 font-medium">UPCOMING</span>
									)}
								</td>
								<td className="px-4 py-2 border-b">{formatDate(bid.createdAt)}</td>
							</tr>
						))
					) : (
						<tr>
							<td colSpan={tableColumn.length} className="text-center text-gray-500 py-6 text-sm">
								No bids available
							</td>
						</tr>
					)}
				</tbody>
			</table>
		</div>
	);
};
