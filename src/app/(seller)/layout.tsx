"use client";

import SellerSidebar from "@/components/SellerSidebar";
import SellerHeader from "@/components/SellerHeader";
import ProtectedRoute from "@/components/ProtectedRoute";
import "react-quill/dist/quill.snow.css";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
	return (
		<ProtectedRoute>
			<div className="min-h-screen bg-gray-50">
				<SellerHeader />
				<SellerSidebar />
				<main className="lg:ml-64 pt-16 min-h-screen">{children}</main>
			</div>
		</ProtectedRoute>
	);
}
