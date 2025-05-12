import type { Metadata } from "next";
import { Raleway } from "next/font/google";

import "./globals.css";
import { Providers } from "@/providers/client-provider";
import { Toaster } from "react-hot-toast";

const raleway = Raleway({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
	title: "Auction Platform",
	description: "A modern auction platform for buying and selling items",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${raleway.className} antialiased bg-blue-50 text-black h-screen w-full`}>
				<Providers>
					<Toaster />
					{children}
				</Providers>
			</body>
		</html>
	);
}
