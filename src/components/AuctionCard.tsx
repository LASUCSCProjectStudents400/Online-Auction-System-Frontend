import { Slide } from "@/animated/Slide";
import { useCountdown } from "@/hooks/useCountDown";
import { Auction } from "@/types/auction.types";
import { currencyFormatter } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaAngleRight, FaRegClock } from "react-icons/fa6";
import { GoTag } from "react-icons/go";

const AuctionCard = ({ auction, index, isSeller }: { auction: Auction; index?: number; isSeller?: boolean }) => {
	const timeRemaining = useCountdown(auction.endTime);

	return (
		<Slide
			towards={index && index % 2 === 1 ? "right" : "left"}
			key={auction.id}
			className="w-full bg-white rounded-lg overflow-hidden shadow-lg"
		>
			<div className="relative">
				<Link href={`/auctions/${auction.id}`}>
					<Image
						src={auction.image}
						alt={auction.title}
						width={500}
						height={500}
						className="w-full h-[15rem] object-cover"
					/>

					<p className="flex items-center space-x-2 absolute top-2 left-2 bg-blue-100 text-primary text-sm font-semibold px-3 py-1 rounded-full">
						<GoTag />
						<span>{auction.category.name}</span>
					</p>

					<p
						className={`absolute top-2 right-2 text-sm font-semibold px-3 py-1 rounded-full 
                                        ${auction.status === "LIVE" && "bg-green-100 text-green-500"}
                                        ${auction.status === "UPCOMING" && "bg-yellow-100 text-yellow-500"}
                                        ${auction.status === "ENDED" && "bg-red-100 text-red-500"}
                                    `}
					>
						<span>{auction.status}</span>
					</p>
				</Link>
			</div>

			<div className="px-5 pb-3">
				<h2 className="text-2xl font-semibold my-5">{auction.title}</h2>

				<div className="flex items-center justify-between mb-5">
					<div>
						<p className="text-gray-500 font-semibold text-sm">Current Price</p>
						<p className="text-lg font-medium">{currencyFormatter(auction.currentPrice)}</p>
					</div>

					<div className="text-right">
						<p className="text-gray-500 font-semibold text-sm">Time Left</p>

						<div className="flex items-center space-x-2">
							<FaRegClock />
							<p className="text-lg font-medium">{timeRemaining}</p>
						</div>
					</div>
				</div>

				<div className="flex items-center justify-between border-t border-gray-200">
					<div className="flex items-center space-x-2">
						<Image
							src={auction.seller.avatar || "/images/authLayout.jpg"}
							alt="Seller Avatar"
							width={50}
							height={50}
							className="rounded-full mt-3 h-8 w-8 object-cover"
						/>
						<p className="font-medium text-gray-500 mt-2">{auction.seller.name}</p>
					</div>

					<Link
						href={`${isSeller ? "/seller/auctions" : "/auctions"}/${auction.id}`}
						className="text-primary font-medium flex items-center space-x-2"
					>
						<span>View</span>
						<FaAngleRight />
					</Link>
				</div>
			</div>
		</Slide>
	);
};

export default AuctionCard;
