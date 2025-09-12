"use client";

import React from "react";
import { useAuctions } from "@/hooks/useAuction";
import { useUser } from "@/hooks/useUser";
import { currencyFormatter } from "@/utils";
import {
	ResponsiveContainer,
	PieChart,
	Pie,
	Cell,
	Tooltip,
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Legend,
} from "recharts";
import { FaBox, FaGavel, FaUsers } from "react-icons/fa";
import { FaNairaSign } from "react-icons/fa6";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const AdminDashboard = () => {
	const { user, allUsers } = useUser();
	const userData = user?.data.user;

	// all auctions (not just seller)
	const { auctions } = useAuctions({});

	const auctionList = auctions?.data.auctions || [];

	const activeAuctions = auctionList.filter((auction) => auction.status === "LIVE");
	const totalRevenue = auctionList.reduce((acc, auction) => acc + auction.currentPrice, 0);
	const totalUsers = allUsers?.data.users || [];

	// Stats
	const stats = [
		{ title: "Total Users", value: totalUsers.length, icon: <FaUsers className="text-2xl" /> },
		{ title: "Total Auctions", value: auctionList.length, icon: <FaBox className="text-2xl" /> },
		{ title: "Live Auctions", value: activeAuctions.length, icon: <FaGavel className="text-2xl" /> },
		{ title: "Total Revenue", value: currencyFormatter(totalRevenue), icon: <FaNairaSign className="text-2xl" /> },
	];

	// Chart Data
	const statusData = [
		{ name: "LIVE", value: auctionList.filter((a) => a.status === "LIVE").length },
		{ name: "ENDED", value: auctionList.filter((a) => a.status === "ENDED").length },
		{ name: "UPCOMING", value: auctionList.filter((a) => a.status === "UPCOMING").length },
	];

	const revenueData = auctionList.map((a) => ({
		name: a.title || `Auction ${a.id.slice(-4)}`, // fallback if no title
		revenue: a.currentPrice,
	}));

	const bidsData = auctionList.map((a) => ({
		name: a.title || `Auction ${a.id.slice(-4)}`,
		bids: (a.bids || []).length,
	}));

	// Custom label function with proper typing
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const renderCustomLabel = (entry: any) => {
		const percent = ((entry.value / auctionList.length) * 100).toFixed(0);
		return `${entry.name} ${percent}%`;
	};

	return (
		<div className="p-4 lg:p-8">
			{/* Header */}
			<div className="mb-8">
				<h1 className="text-2xl lg:text-4xl font-bold mb-2">Welcome, {userData?.name}</h1>
				<p className="text-gray-600 text-sm lg:text-base">Admin overview of all auctions</p>
			</div>

			{/* Stats Grid */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
				{stats.map((stat, index) => (
					<div key={index} className="bg-white p-4 lg:p-6 rounded-xl border border-gray-100 shadow-sm">
						<div className="flex items-center justify-between mb-4">
							<div className="text-primary">{stat.icon}</div>
						</div>
						<h3 className="text-xl lg:text-2xl font-bold mb-1">{stat.value}</h3>
						<p className="text-gray-600 text-xs lg:text-sm">{stat.title}</p>
					</div>
				))}
			</div>

			{/* Charts */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Auction Status Distribution */}
				<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
					<h2 className="text-lg font-semibold mb-4">Auction Status Distribution</h2>
					<ResponsiveContainer width="100%" height={300}>
						<PieChart>
							<Pie
								data={statusData}
								cx="50%"
								cy="50%"
								labelLine={false}
								label={renderCustomLabel}
								outerRadius={100}
								dataKey="value"
							>
								{statusData.map((_, index) => (
									<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
								))}
							</Pie>
							<Tooltip />
						</PieChart>
					</ResponsiveContainer>
				</div>

				{/* Revenue per Auction */}
				<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
					<h2 className="text-lg font-semibold mb-4">Revenue per Auction</h2>
					<ResponsiveContainer width="100%" height={300}>
						<BarChart data={revenueData}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="name" />
							<YAxis />
							<Tooltip />
							<Legend />
							<Bar dataKey="revenue" fill="#8884d8" />
						</BarChart>
					</ResponsiveContainer>
				</div>

				{/* Bids per Auction */}
				<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
					<h2 className="text-lg font-semibold mb-4">Bids per Auction</h2>
					<ResponsiveContainer width="100%" height={300}>
						<BarChart data={bidsData}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="name" />
							<YAxis />
							<Legend />
							<Bar dataKey="bids" fill="#82ca9d" />
						</BarChart>
					</ResponsiveContainer>
				</div>
			</div>
		</div>
	);
};

export default AdminDashboard;
