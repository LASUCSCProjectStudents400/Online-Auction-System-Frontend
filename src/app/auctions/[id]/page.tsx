"use client";

import Image from "next/image";
import Header from "@/components/Header";
import { useAuctions } from "@/hooks/useAuction";
import { currencyFormatter, getTimeRemaining } from "@/utils";
import Spinner from "@/ui/Spinner";

const AuctionIdPage = ({ params }: { params: { id: string } }) => {
	const { auction, isLoadingSingleAuction, singleAuctionError } = useAuctions(params.id);

	const auctionData = auction?.data.auction;
	const timeRemaining = getTimeRemaining(auctionData?.endTime as string);

	return (
		<div>
			<Header />

			{isLoadingSingleAuction && <Spinner />}

			{singleAuctionError && <div className="text-red-500 text-center py-10">Error: {singleAuctionError.message}</div>}

			{!singleAuctionError && !isLoadingSingleAuction && auctionData && (
				<div className="flex items-center lg:px-20 md:px-10 px-5 mt-16 gap-10 flex-col md:flex-row">
					<Image
						src={auctionData?.image as string}
						alt={auctionData?.title as string}
						width={500}
						height={500}
						className="w-full h-[30rem] object-cover rounded-xl"
					/>

					<div className="w-full">
						<span className="font-medium text-primary bg-blue-100 rounded-full py-2 px-5">
							{auctionData?.category.name}
						</span>
						<h1 className="md:text-5xl font-bold my-5">{auctionData?.title}</h1>
						<p className="text-lg">{auctionData?.description}</p>

						<hr className="mt-5" />

						<div className="flex justify-between mt-5 font-semibold text-lg">
							<p>Starting Price</p>
							<p>{currencyFormatter(auctionData?.startingPrice as number)}</p>
						</div>
						<div className="flex justify-between mt-2 font-semibold text-lg">
							<p>Current Price</p>
							<p>{currencyFormatter(auctionData?.currentPrice as number)}</p>
						</div>
						<div className="flex justify-between mt-2 font-semibold text-lg">
							<p>Time Left</p>
							<p className={`${timeRemaining === "Ended" && "text-red-500"}`}>{timeRemaining}</p>
						</div>

						<hr className="mt-5" />

						<button className="w-full p-3 bg-primary text-white rounded-md">Place Bid</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default AuctionIdPage;
