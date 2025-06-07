"use client";

import CustomLayout from "@/components/CustomLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import Table from "@/components/Table";
import { useBid } from "@/hooks/useBid";
import MiniSpinner from "@/ui/MiniSpinner";
import { AxiosError } from "axios";
import React from "react";

const BidHistory = () => {
	const { bidHistory, isLoading, bidHistoryError } = useBid({});

	return (
		<CustomLayout>
			<ProtectedRoute>
				<div className="lg:px-20 md:px-10 px-5 pt-32 pb-8">
					<h1 className="text-2xl font-semibold mb-2">
						All your bids &mdash; <span className="text-gray-500">Bid History</span>
					</h1>

					{isLoading && (
						<div className="flex justify-center items-center py-10">
							<MiniSpinner color="#2e5bff" size="40" />
						</div>
					)}

					{bidHistoryError && (
						<div className="text-lg font-medium text-center py-10">
							Error:{" "}
							{((bidHistoryError as AxiosError).response?.data as { message: string }).message ||
								"An error occurred while fetching bid history."}
						</div>
					)}

					{bidHistory?.data && (
						<Table
							data={bidHistory}
							tableColumn={["BIDDER", "EMAIL", "AUCTION ITEM", "BID AMOUNT", "ROLE", "STATUS", "CREATED AT"]}
						/>
					)}
				</div>
			</ProtectedRoute>
		</CustomLayout>
	);
};

export default BidHistory;
