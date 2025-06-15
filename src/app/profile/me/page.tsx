"use client";

import ProfileLayout from "@/components/ProfileLayout";
import ChangePassword from "@/components/ChangePassword";
import UpdateDetails from "@/components/UpdateDetails";

const MyProfile = () => {
	return (
		<ProfileLayout>
			<div>
				<UpdateDetails />
				<ChangePassword />
			</div>
		</ProfileLayout>
	);
};

export default MyProfile;
