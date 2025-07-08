"use client";

import React from "react";
import CreateAuctionForm from "@/components/CreateAuctionForm";

const CreateAuction = () => {
	return (
		<div className="lg:px-20 md:px-10 px-5 pt-10 pb-10">
			<div className="text-center mb-12">
				<h1 className="text-4xl font-bold text-gray-900 mb-4">Create New Auction</h1>
				<p className="text-lg text-gray-600 max-w-2xl mx-auto">
					List your item and let bidders compete for the best price. Fill in all the details below to get started.
				</p>
			</div>

			<div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-w-4xl mx-auto">
				<div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
					<h2 className="text-2xl font-semibold text-white">Auction Details</h2>
					<p className="text-blue-100 mt-1">Complete all fields to create your auction</p>
				</div>

				{/* Add your existing create auction form here */}
				<CreateAuctionForm />
			</div>
		</div>
	);
};

export default CreateAuction;
