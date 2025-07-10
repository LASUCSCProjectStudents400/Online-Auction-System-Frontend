"use client";

import React from "react";
import { useAuctions } from "@/hooks/useAuction";
import { FaBox, FaGavel, FaUsers } from "react-icons/fa";
import { useUser } from "@/hooks/useUser";
import { currencyFormatter } from "@/utils";
import { FaNairaSign } from "react-icons/fa6";

const SellerDashboard = () => {
	const { user } = useUser();
	const userData = user?.data.user;

	const { auctions } = useAuctions({ sellerId: userData?.id });

	const activeAuctions = auctions?.data.auctions.filter((auction) => auction.status === "LIVE");
	const totalRevenue = auctions?.data.auctions.reduce((acc, auction) => acc + auction.currentPrice, 0);
	const totalBids = auctions?.data.auctions.reduce((acc, auction) => acc + (auction.bids || []).length, 0);

	const stats = [
		{ title: "Total Auctions", value: auctions?.data.auctions.length || 0, icon: <FaBox className="text-2xl" /> },
		{ title: "Live Auctions", value: activeAuctions?.length || 0, icon: <FaGavel className="text-2xl" /> },
		{
			title: "Total Revenue",
			value: currencyFormatter(totalRevenue || 0),
			icon: <FaNairaSign className="text-2xl" />,
		},
		{ title: "Total Bids", value: totalBids || 0, icon: <FaUsers className="text-2xl" /> },
	];

	return (
		<div className="p-4 lg:p-8">
			{/* Header */}
			<div className="mb-8">
				<h1 className="text-2xl lg:text-4xl font-bold mb-2">Welcome, {userData?.name}</h1>
				<p className="text-gray-600 text-sm lg:text-base">Here&apos;s an overview of your auction performance</p>
			</div>

			{/* Stats Grid */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{stats.map((stat, index) => (
					<div key={index} className="bg-white p-4 lg:p-6 rounded-xl border border-gray-100 shadow-sm">
						<div className="flex items-center justify-between mb-4">
							<div className="text-primary">{stat.icon}</div>
							<div className="text-xs font-medium text-gray-500">Last 30 days</div>
						</div>
						<h3 className="text-xl lg:text-2xl font-bold mb-1">{stat.value}</h3>
						<p className="text-gray-600 text-xs lg:text-sm">{stat.title}</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default SellerDashboard;
