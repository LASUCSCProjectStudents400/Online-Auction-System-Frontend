import { BidHistoryResponse } from "@/types/bid.types";
import { formatDate } from "@/utils";
import { Table as HeroTable, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";

import React from "react";

interface TableProps {
	tableColumn: string[];
	data: BidHistoryResponse | undefined;
}

const Table = ({ tableColumn, data }: TableProps) => {
	return (
		<div className="flex flex-col gap-3 bg-blue-50 py-10">
			<HeroTable
				aria-label="Example static collection table"
				defaultSelectedKeys={["2"]}
				color="secondary"
				selectionMode="single"
				className="text-left overflow-x-auto bg-blue-100 w-full"
				classNames={{
					wrapper: "bg-transparent border-none rounded-none min-w-[40rem] w-full", // Or whatever background you want
					table: "bg-blue-400",
					thead: "bg-blue-100",
					tbody: "bg-white",
					tr: "hover:bg-blue-50",
				}}
			>
				<TableHeader>
					{tableColumn?.map((column, index) => (
						<TableColumn key={index} className="p-2">
							{column}
						</TableColumn>
					))}
				</TableHeader>

				<TableBody>
					{data && data.data.length > 0 ? (
						data.data.map((bid, i) => (
							<TableRow key={i}>
								<TableCell>{bid.user.name}</TableCell>
								<TableCell>{bid.user.email}</TableCell>
								<TableCell>{bid.auction.title}</TableCell>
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
							<TableCell colSpan={tableColumn.length} className="text-center text-gray-500 text-2xl font-light py-8">
								No bids available
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</HeroTable>
		</div>
	);
};

export default Table;
