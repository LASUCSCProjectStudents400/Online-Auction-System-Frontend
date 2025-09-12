"use client";

import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";
import ProtectedRoute from "@/components/ProtectedRoute";
import "react-quill/dist/quill.snow.css";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
	return (
		<ProtectedRoute>
			<div className="min-h-screen bg-gray-50">
				<AdminHeader />
				<AdminSidebar />
				<main className="lg:ml-64 pt-16 min-h-screen">{children}</main>
			</div>
		</ProtectedRoute>
	);
}
