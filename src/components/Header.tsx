"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Logo from "@/components/Logo";

import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { FaArrowLeft, FaRegBell } from "react-icons/fa6";
import ProfileDropdown from "./ProfileDropdown";
import { useUser } from "@/hooks/useUser";
import WonAuctionsModal from "./WonAuctionsModal";
import { useWonAuctions } from "@/hooks/useWonAuction";

const Header = () => {
	const pathname = usePathname();
	const { user } = useUser();
	const { wonAuctionsCount } = useWonAuctions();

	const [, setIsActive] = React.useState(0);
	const [showNav, setShowNav] = React.useState(false);
	const [showWonAuctions, setShowWonAuctions] = React.useState(false);

	const navContent = [
		{ title: "Home", href: "/" },
		{ title: "Auctions", href: "/auctions" },
		{ title: "Categories", href: "/categories" },
		{ title: "Bid History", href: "/bid-history" },
	];

	function handleClick(index: number) {
		setIsActive(index);
		setShowNav(false);
	}

	return (
		<header className="flex items-center justify-between gap-2 fixed lg:w-[calc(100%-5rem)] md:w-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] -translate-x-1/2 left-1/2 top-5 z-50 bg-blue-100/90 p-5 border rounded-lg shadow-sm">
			<Logo />

			{/* ============ Large Screen Menu ============ */}
			<nav className="sm:block hidden">
				<ul className="flex md:space-x-7 space-x-3 font-semibold text-lg">
					{navContent.map((value, i) => {
						return (
							<li
								key={value.title}
								onClick={() => handleClick(i)}
								className={`${
									(pathname.includes(value.href) && value.href !== "/") || pathname === value.href
										? "text-primary after:contents after:absolute after:-bottom-2 after:left-1/2 after:bg-primary after:h-[5px] after:rounded-full after:w-[5px]"
										: ""
								} relative`}
							>
								<Link
									href={value.href}
									className={`${
										(pathname.includes(value.href) && value.href !== "/") || pathname === value.href
											? "text-primary"
											: ""
									} flex items-center p-1`}
								>
									{value.title}
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>

			{!user?.data.user && (
				<div className="sm:flex items-center gap-3 hidden">
					<Link href="/login" className="text-primary font-semibold">
						Login
					</Link>
					<Link href="/signup" className="bg-primary text-white rounded-md px-4 py-2">
						Sign Up
					</Link>
				</div>
			)}

			{/* Profile Dropdown */}
			<div className="flex items-center gap-3">
				{user?.data.user && (
					<div className="flex items-center gap-5">
						<div className="relative cursor-pointer" onClick={() => setShowWonAuctions(true)}>
							<FaRegBell size={20} className="text-primary" />

							{wonAuctionsCount > 0 && (
								<span className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-sm font-semibold absolute -top-2 -right-2">
									{wonAuctionsCount}
								</span>
							)}
						</div>

						{showWonAuctions && (
							<WonAuctionsModal showWonAuctions={showWonAuctions} setShowWonAuctions={setShowWonAuctions} />
						)}

						<div className="hover:text-primary font-semibold">
							<ProfileDropdown user={user?.data.user} />
						</div>
					</div>
				)}

				{/* Menu Icon */}
				{!showNav && (
					<HiOutlineMenuAlt3
						className="sm:hidden cursor-pointer text-primary"
						size={30}
						onClick={() => setShowNav(true)}
					/>
				)}
			</div>

			{/* =========== Mobile Menu ============ */}
			<nav
				className={`${
					showNav ? "-left-5" : "-left-[200%]"
				} flex flex-col bg-blue-100 h-screen w-screen p-5 fixed -top-5 z-30 transition-all duration-300 ease-in-out sm:hidden`}
			>
				<div className="w-full mb-20 mt-2 flex items-center justify-between">
					<Logo />
					<FaArrowLeft size={25} onClick={() => setShowNav(false)} className="text-primary cursor-pointer" />
				</div>

				<ul>
					{navContent.map((value, i) => {
						return (
							<li
								key={value.title}
								onClick={() => handleClick(i)}
								className={`${
									pathname === value.href && "text-primary"
								} w-full mb-5 relative hover:text-primary font-medium text-lg border-b border-b-blue-200`}
							>
								<Link href={value.href} className="flex items-center px-3 py-1.5">
									{value.title}
								</Link>
							</li>
						);
					})}
				</ul>

				{!user?.data.user && (
					<div className="flex flex-col w-full gap-y-3 mt-auto text-center text-lg">
						<Link href="/login" className="w-full text-primary py-3 font-medium">
							Login
						</Link>

						<Link href="/signup" className="py-3 w-full bg-primary rounded-md text-white">
							Sign Up
						</Link>
					</div>
				)}
			</nav>
		</header>
	);
};

export default Header;
