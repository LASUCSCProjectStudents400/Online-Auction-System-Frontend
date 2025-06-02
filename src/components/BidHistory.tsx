import React from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Spinner } from "@heroui/react";
import { useBid } from "@/hooks/useBid";
import { formatDate } from "@/utils";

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
				aria-label="Example static collection table"
				defaultSelectedKeys={["2"]}
				color="secondary"
				selectionMode="single"
				className="text-left overflow-x-auto"
				classNames={{
					wrapper: "bg-transparent border-none rounded-none min-w-[40rem]", // Or whatever background you want
					table: "min-w-full bg-blue-400",
					thead: "bg-blue-100",
					tbody: "bg-white",
					tr: "hover:bg-blue-50",
				}}
			>
				<TableHeader>
					<TableColumn className="p-2">BIDDER</TableColumn>
					<TableColumn className="p-2">EMAIL</TableColumn>
					<TableColumn className="p-2">BID AMOUNT</TableColumn>
					<TableColumn className="p-2">ROLE</TableColumn>
					<TableColumn className="p-2">STATUS</TableColumn>
					<TableColumn className="p-2">CREATED AT</TableColumn>
				</TableHeader>

				<TableBody>
					{bidHistoryByAuctionId?.data && bidHistoryByAuctionId.data.length > 0 ? (
						bidHistoryByAuctionId.data.map((bid, i) => (
							<TableRow key={i}>
								<TableCell>{bid.user.name}</TableCell>
								<TableCell>{bid.user.email}</TableCell>
								<TableCell className="text-primary font-semibold">{bid.amount}</TableCell>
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
								<TableCell>{formatDate(bid.createdAt)}</TableCell>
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
