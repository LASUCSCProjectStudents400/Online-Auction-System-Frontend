"use client";

import { Slide } from "@/animated/Slide";
import { useUser } from "@/hooks/useUser";
import Link from "next/link";

const HomeMain = () => {
	const { user, isLoading } = useUser();
	return (
		<div className="lg:px-20 md:px-10 px-5 md:h-screen md:py-20 pt-32 py-20 md:pt-0 flex flex-col items-center justify-center text-center">
			<Slide
				towards="right"
				className="md:text-lg sm:text-sm text-xs text-primary font-medium bg-blue-100 w-fit py-2 px-4 rounded-md items-center"
			>
				Your Gateway to Rare Finds. Secure Your Wins.
			</Slide>

			<Slide
				className="lg:text-6xl md:text-5xl text-3xl max-w-5xl font-extrabold pb-8 pt-5 text-white leading-[1.3]"
				style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)" }}
				towards="left"
			>
				Explore Exclusive Treasures. Claim Your Next Great Find.
			</Slide>

			{!isLoading && (
				<Slide towards="right">
					<Link
						href={`${user?.data.user ? "/auctions" : "/login"}`}
						className="md:py-4 py-2.5 sm:px-16 px-10 rounded-md bg-primary text-white"
					>
						{user?.data.user ? "Explore Auctions" : "Get Started"}
					</Link>
				</Slide>
			)}
		</div>
	);
};

export default HomeMain;
