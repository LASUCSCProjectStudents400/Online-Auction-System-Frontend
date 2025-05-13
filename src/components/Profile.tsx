import { useUser } from "@/hooks/useUser";
import { formatDate } from "@/utils";
import Image from "next/image";
import React from "react";

const Profile = () => {
	const { user } = useUser();
	return (
		<div className="sm:w-1/3">
			<Image
				src={
					user?.data.user.avatar ||
					"https://res.cloudinary.com/dt0ztptgs/image/upload/v1724925223/gbyg5hwohejzvyowbghf.jpg"
				}
				alt="Profile"
				width={500}
				height={500}
				className="rounded-full cursor-pointer w-72"
			/>
			<div className="flex flex-col mt-5">
				<div className="flex items-center space-x-3">
					<h1 className="text-2xl font-bold">{user?.data.user.name}</h1>
					{user?.data.user.isVerified ? (
						<span className="text-primary bg-blue-100 py-0.5 px-2 text-sm rounded-full w-fit">Verified</span>
					) : (
						<span className="text-yellow-500 bg-yellow-50 py-0.5 px-2 text-sm rounded-full w-fit">Not Verified</span>
					)}
				</div>

				<div className="flex items-center space-x-3 mt-2 font-medium">
					<p>Email:</p>
					<p>{user?.data.user.email}</p>
				</div>
				{user?.data.user.phone && (
					<div className="flex items-center space-x-3 mt-2 font-medium">
						<p>Phone No: </p>
						<p>{user?.data.user.phone}</p>
					</div>
				)}
				<div className="flex items-center space-x-3 mt-2 font-medium">
					<p>Member Since: </p>
					<p>{formatDate(user?.data.user.createdAt as string)}</p>
				</div>
			</div>
		</div>
	);
};

export default Profile;
