import CustomLayout from "@/components/CustomLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import React from "react";

const CreateAuction = () => {
	return (
		<CustomLayout>
			<ProtectedRoute>
				<div className="lg:px-20 md:px-10 px-5 pt-32 pb-8">Create Auction</div>
			</ProtectedRoute>
		</CustomLayout>
	);
};

export default CreateAuction;
