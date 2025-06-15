import React from "react";
import Header from "./Header";
import Profile from "./Profile";
import ProtectedRoute from "./ProtectedRoute";

const ProfileLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<ProtectedRoute>
			<Header />

			<div className="lg:px-20 md:px-10 px-5 pt-36 h-full bg-blue-50">
				<h1 className="text-4xl mb-10">My Profile</h1>

				<div className="flex md:flex-row flex-col gap-5">
					<Profile />

					<main className="md:w-2/3 p-5 md:h-[calc(100vh-14rem)] md:overflow-scroll">{children}</main>
				</div>
			</div>
		</ProtectedRoute>
	);
};

export default ProfileLayout;
