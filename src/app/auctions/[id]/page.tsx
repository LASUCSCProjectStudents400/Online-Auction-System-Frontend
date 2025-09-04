"use client";

import Image from "next/image";

import { useForm } from "react-hook-form";
import { useBid } from "@/hooks/useBid";
import { useAuctions } from "@/hooks/useAuction";
import { currencyFormatter } from "@/utils";

import Spinner from "@/ui/Spinner";
import Modal from "@/components/Modal";
import CustomLayout from "@/components/CustomLayout";
import BidHistory from "@/components/BidHistory";
import { Slide } from "@/animated/Slide";
import { useCountdown } from "@/hooks/useCountDown";
import ProtectedRoute from "@/components/ProtectedRoute";

const AuctionIdPage = ({ params }: { params: { id: string } }) => {
	const { auction, isLoadingSingleAuction, singleAuctionError } = useAuctions({ auctionId: params.id });

	const auctionData = auction?.data.auction;
	const timeRemaining = useCountdown(auctionData?.endTime as string);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<{ amount: number }>();

	const { placeBid, isPlacingBid } = useBid({ reset });

	const onSubmit = (data: { amount: number }) => {
		placeBid({ auctionId: params.id, amount: +data.amount });
	};

	return (
		<CustomLayout>
			<ProtectedRoute>
				{isLoadingSingleAuction && <Spinner />}

				{singleAuctionError && (
					<div className="text-red-500 text-center py-10">Error: {singleAuctionError.message}</div>
				)}

				{!singleAuctionError && !isLoadingSingleAuction && auctionData && (
					<div>
						<div className="bg-blue-50 flex items-center lg:px-20 md:px-10 px-5 pt-32 sm:pb-20 pb-10 gap-10 flex-col md:flex-row">
							<Slide towards="left" className="w-full h-[30rem]">
								<Image
									src={auctionData?.image as string}
									alt={auctionData?.title as string}
									width={500}
									height={500}
									className="w-full h-full object-cover rounded-xl"
								/>
							</Slide>

							<Slide towards="right" className="w-full">
								<span className="font-medium text-primary bg-blue-100 rounded-full py-2 px-5">
									{auctionData?.category.name}
								</span>
								<h1 className="lg:text-5xl md:text-4xl text-3xl font-bold my-5">{auctionData?.title}</h1>
								<div className="text-lg" dangerouslySetInnerHTML={{ __html: auctionData.description }}></div>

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

								<Modal
									modalOpenTitle={
										auctionData?.status === "LIVE"
											? "Place a Bid"
											: auctionData.status === "UPCOMING"
											? "Auction Not Started"
											: auctionData.status === "ENDED"
											? "Auction Ended"
											: "Auction Cancelled"
									}
									modalTitle="Place a Bid"
									isLoading={isPlacingBid}
									onSubmit={handleSubmit(onSubmit)}
									modalBody={
										<form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
											<p className="text-lg font-semibold">
												Current Price: {currencyFormatter(auctionData?.currentPrice as number)}
											</p>
											<p className="text-gray-500">
												Minimum Bid: {currencyFormatter((auctionData?.currentPrice as number) + 1)}
											</p>

											<input
												type="number"
												placeholder="Enter your bid amount"
												className="border p-2 rounded-md focus-within:outline-primary"
												{...register("amount", {
													required: "Bid amount is required",
													min: {
														value: (auctionData?.currentPrice as number) + 1,
														message: `Minimum bid is ${currencyFormatter((auctionData?.currentPrice as number) + 1)}`,
													},
												})}
											/>
											{errors.amount && <p className="text-red-500">{errors.amount.message}</p>}
										</form>
									}
								/>
							</Slide>
						</div>

						<BidHistory auctionId={params.id} auctionTitle={auction.data.auction.title} />
					</div>
				)}
			</ProtectedRoute>
		</CustomLayout>
	);
};

export default AuctionIdPage;
