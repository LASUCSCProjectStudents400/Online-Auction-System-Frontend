import { useAuth } from "@/hooks/useAuth";
import { User } from "@/types/auth.types";
import MiniSpinner from "@/ui/MiniSpinner";
import { getFirstLetter } from "@/utils";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const ProfileDropdown = ({ user }: { user: User | undefined }) => {
	const { isLoggingOut, logout } = useAuth();
	const router = useRouter();

	return (
		<Dropdown>
			<DropdownTrigger>
				{user?.avatar ? (
					<Image src={user.avatar} alt="Profile" width={40} height={40} className="rounded-full cursor-pointer" />
				) : (
					<div className="bg-blue-200 text-primary w-10 h-10 rounded-full border border-primary flex items-center justify-center cursor-pointer">
						{getFirstLetter(user?.name as string)}
					</div>
				)}
			</DropdownTrigger>

			<DropdownMenu aria-label="Static Actions">
				<DropdownItem key="profile">
					<div className="flex items-center gap-2 border-b border-b-gray-200 pb-2">
						{user?.avatar ? (
							<Image src={user.avatar} alt="Profile" width={40} height={40} className="rounded-full cursor-pointer" />
						) : (
							<div className="bg-blue-200 text-primary w-8 h-8 rounded-full border border-primary flex items-center justify-center cursor-pointer">
								{getFirstLetter(user?.name as string)}
							</div>
						)}
						<div>
							<p className="text-sm font-semibold">{user?.name}</p>
							<p className="text-xs text-gray-500">{user?.email}</p>
						</div>
					</div>
				</DropdownItem>
				{user?.role === "SELLER" ? (
					<DropdownItem key="create-auction" onClick={() => router.push("/create-auction")}>
						Create Auction
					</DropdownItem>
				) : null}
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
