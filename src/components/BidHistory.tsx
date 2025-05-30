import React from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Spinner } from "@heroui/react";
import { useBid } from "@/hooks/useBid";
import { formatDate } from "@/utils";

export default function TableComponent({ auctionId, auctionTitle }: { auctionId: string; auctionTitle: string }) {
	const { bidHistory, bidHistoryError, isLoadingBidHistory } = useBid({ auctionId: { auctionId } });

	if (isLoadingBidHistory) return <Spinner />;
	if (bidHistoryError) return <div className="text-red-500 text-center py-10">Error: {bidHistoryError.message}</div>;

	return (
		<div className="flex flex-col gap-3 lg:px-20 md:px-10 px-5 bg-blue-50 py-10">
			<h1 className="text-2xl font-semibold mb-2">
				Bid History &mdash; <span className="text-gray-500">{auctionTitle}</span>
			</h1>

			<Table
				aria-label="Example static collection table"
				defaultSelectedKeys={["2"]}
				color="secondary"
				selectionMode="single"
				className="text-left"
			>
				<TableHeader>
					<TableColumn className="p-2">NAME</TableColumn>
					<TableColumn className="p-2">EMAIL</TableColumn>
					<TableColumn className="p-2">HIGHEST BIDDER ID</TableColumn>
					<TableColumn className="p-2">ROLE</TableColumn>
					<TableColumn className="p-2">STATUS</TableColumn>
					<TableColumn className="p-2">CURRENT PRICE</TableColumn>
					<TableColumn className="p-2">CREATED AT</TableColumn>
				</TableHeader>

				<TableBody>
					{bidHistory?.data && bidHistory.data.length > 0 ? (
						bidHistory.data.map((bid, i) => (
							<TableRow key={i}>
								<TableCell>{bid.user.name}</TableCell>
								<TableCell>{bid.user.email}</TableCell>
								<TableCell>{bid.auction.highestBidderId}</TableCell>
								<TableCell>{bid.user.role}</TableCell>
								<TableCell>
									{bid.auction.status === "LIVE" ? (
										<span className="text-green-500 bg-green-100 py-1 px-2 rounded-full text-sm">LIVE</span>
									) : bid.auction.status === "ENDED" ? (
										<span className="text-red-500 bg-red-100 py-1 px-2 rounded-full text-sm">ENDED</span>
									) : (
										<span className="text-yellow-500 bg-yellow-100 py-1 px-2 rounded-full text-sm">UPCOMING</span>
									)}
								</TableCell>
								<TableCell className="text-primary font-semibold">{bid.auction.currentPrice}</TableCell>
								<TableCell>{formatDate(bid.auction.createdAt)}</TableCell>
							</TableRow>
						))
					) : (
						<TableRow>
							<TableCell colSpan={7} className="text-center text-gray-500 text-2xl font-light py-8">
								No bids available
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}
