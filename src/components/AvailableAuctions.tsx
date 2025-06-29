"use client";

import Link from "next/link";
import { useAuctions } from "@/hooks/useAuction";
import { Slide } from "@/animated/Slide";

const AvailableAuctions = () => {
	const { auctions } = useAuctions({});
	const auctionLength = auctions?.results;

	return (
		<div className="bg-gray-100 p-2 md:px-20 px-5 text-white py-20 flex items-center justify-center">
			<div className="grid md:grid-cols-5 grid-cols-6 md:gap-5 gap-3 h-[30rem] max-h-[50rem] max-w-[100rem] w-full">
				<Slide
					towards="left"
					style={{
						background:
							"linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/home-main.jpg')",
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
					className="row-span-3 md:col-span-2 col-span-3 md:rounded-3xl rounded-xl md:p-5 p-2 flex flex-col md:justify-end justify-center md:items-start items-center space-y-5 md:text-start text-center"
				>
					<p className="md:text-xl text-lg font-medium">Exploring the world, one adventure at a time.</p>
					<Link href="/auctions" className="bg-primary rounded-md text-white px-5 py-2">
						Auctions
					</Link>
				</Slide>
				<Slide
					towards="right"
					className="md:row-span-5 row-span-3 col-span-3 flex items-center justify-center md:rounded-3xl rounded-xl md:p-5 p-2"
					style={{
						background:
							"linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/authLayout.jpg')",
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
				>
					<h2 className="lg:text-4xl md:text-3xl text-lg font-semibold text-white text-center">
						Creating memories of a lifetime, one moment at a time.
					</h2>
				</Slide>
				<Slide
					towards="left"
					style={{
						background:
							"linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/home-main.jpg')",
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
					className="row-span-2 md:col-span-2 col-span-6 md:rounded-3xl rounded-xl p-5 flex flex-col justify-end"
				>
					<p className="text-lg font-medium">Available Auctions</p>
					<h2 className="text-5xl font-bold">{auctionLength}</h2>
				</Slide>
			</div>
		</div>
	);
};

export default AvailableAuctions;
