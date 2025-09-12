"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { FaHome, FaBox, FaBars, FaTimes } from "react-icons/fa";
import { FaCoins, FaList, FaUsers } from "react-icons/fa6";
import Logo from "./Logo";

const navItems = [
	{ href: "/admin", label: "Dashboard", icon: <FaHome /> },
	{ href: "/admin/auctions", label: "Auctions", icon: <FaBox /> },
	{ href: "/admin/categories", label: "Categories", icon: <FaList /> },
	{ href: "/admin/users", label: "Users", icon: <FaUsers /> },
	{ href: "/admin/bids", label: "Bids", icon: <FaCoins /> },
];

const AdminSidebar = () => {
	const pathname = usePathname();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	// Close mobile menu when route changes
	useEffect(() => {
		setIsMobileMenuOpen(false);
	}, [pathname]);

	// Close mobile menu when screen size becomes large
	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth >= 1024) {
				setIsMobileMenuOpen(false);
			}
		};

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	return (
		<>
			{/* Mobile Menu Button */}
			<button
				onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
				className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-md text-gray-700 hover:text-primary transition-colors"
			>
				{isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
			</button>

			{/* Overlay */}
			{isMobileMenuOpen && (
				<div
					className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
					onClick={() => setIsMobileMenuOpen(false)}
				/>
			)}

			{/* Sidebar */}
			<div
				className={`bg-white fixed top-0 left-0 h-screen z-40 transition-transform duration-300 ease-in-out ${
					isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
				} lg:w-64 w-3/4`}
			>
				<div className="flex items-center justify-center py-6 mb-4">
					<Logo size="sm" href="/seller" />
				</div>

				<nav className="px-4">
					<ul className="space-y-2">
						{navItems.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
										pathname === item.href ? "bg-primary text-white" : "text-gray-700 hover:bg-blue-50"
									}`}
								>
									<span className="text-xl">{item.icon}</span>
									<span>{item.label}</span>
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</>
	);
};

export default AdminSidebar;
