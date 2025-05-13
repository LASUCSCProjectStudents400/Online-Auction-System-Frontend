import React from "react";
import Header from "./Header";
import Profile from "./Profile";

const ProfileLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div>
			<Header />

			<div className="flex lg:px-20 md:px-10 px-5 pt-36">
				<Profile />

				<main className="w-2/3">{children}</main>
			</div>
		</div>
	);
};

export default ProfileLayout;
