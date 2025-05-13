import { useAuth } from "@/hooks/useAuth";
import { useUser } from "@/hooks/useUser";
import MiniSpinner from "@/ui/MiniSpinner";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const ProfileDropdown = () => {
	const { user } = useUser();
	const { isLoggingOut, logout } = useAuth();
	const router = useRouter();

	return (
		<Dropdown>
			<DropdownTrigger>
				<Image
					src={
						user?.data.user.avatar ||
						"https://res.cloudinary.com/dt0ztptgs/image/upload/v1724925223/gbyg5hwohejzvyowbghf.jpg"
					}
					alt="Profile"
					width={40}
					height={40}
					className="rounded-full cursor-pointer"
				/>
			</DropdownTrigger>

			<DropdownMenu aria-label="Static Actions">
				<DropdownItem key="profile">
					<div className="flex items-center gap-2 border-b border-b-gray-200 pb-2">
						<Image
							src={
								user?.data.user.avatar ||
								"https://res.cloudinary.com/dt0ztptgs/image/upload/v1724925223/gbyg5hwohejzvyowbghf.jpg"
							}
							alt="Profile"
							width={40}
							height={40}
							className="rounded-full cursor-pointer"
						/>
						<div>
							<p className="text-sm font-semibold">{user?.data.user.name}</p>
							<p className="text-xs text-gray-500">{user?.data.user.email}</p>
						</div>
					</div>
				</DropdownItem>
				<DropdownItem key="view-profile" onClick={() => router.push("/profile/me")}>
					View Profile
				</DropdownItem>
				<DropdownItem key="logout" className="text-red-500 flex items-center gap-2" onClick={() => logout()}>
					<span>Logout</span>
					{isLoggingOut && <MiniSpinner />}
				</DropdownItem>
			</DropdownMenu>
		</Dropdown>
	);
};

export default ProfileDropdown;
