import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

import "./globals.css";
import { Providers } from "@/providers/client-provider";

const dm_sans = DM_Sans({ subsets: ["latin"], weight: ["400", "700"] });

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
			<body className={`${dm_sans.className} antialiased`}>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
