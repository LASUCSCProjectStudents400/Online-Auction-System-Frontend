"use client";

import React from "react";
import { useUser } from "@/hooks/useUser";
import ProfileDropdown from "./ProfileDropdown";
// import { FaBell } from "react-icons/fa";

const AdminHeader = () => {
	const { user } = useUser();

	return (
		<header className="fixed top-0 lg:left-64 left-0 right-0 bg-white border-b z-40 px-4 lg:px-8 py-4">
			<div className="flex items-center justify-between">
				<div className="lg:block hidden">
					<h2 className="text-xl font-semibold text-gray-800">Admin Portal</h2>
				</div>

				{/* Mobile Title */}
				<div className="lg:hidden flex items-center justify-center flex-1">
					<h2 className="text-lg font-semibold text-gray-800">Admin Portal</h2>
				</div>

				<div className="flex items-center space-x-6">
					{/* Notifications */}
					{/* <button className="relative text-gray-600 hover:text-primary transition-colors">
                        <FaBell size={20} />
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                            3
                        </span>
                    </button> */}

					{/* Profile */}
					{user?.data.user && (
						<div className="hover:text-primary">
							<ProfileDropdown user={user.data.user} />
						</div>
					)}
				</div>
			</div>
		</header>
	);
};

export default AdminHeader;
