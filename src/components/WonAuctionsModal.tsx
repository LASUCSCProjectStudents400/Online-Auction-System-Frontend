import React from "react";
import Link from "next/link";

import { useAuctions } from "@/hooks/useAuction";
import { Modal, ModalContent, ModalHeader } from "@heroui/react";
import MiniSpinner from "@/ui/MiniSpinner";
import { currencyFormatter } from "@/utils";
import { AxiosError } from "axios";

const WonAuctionsModal = ({
	showWonAuctions,
	setShowWonAuctions,
}: {
	showWonAuctions: boolean;
	setShowWonAuctions: (show: boolean) => void;
}) => {
	const { wonAuctions, isLoadingWonAuctions, wonAuctionsError } = useAuctions({});

	return (
		<Modal isOpen={showWonAuctions} onOpenChange={setShowWonAuctions} size="2xl">
			<ModalContent className="p-6">
				<ModalHeader>
					<h2 className="text-2xl font-bold text-gray-800">Won Auctions</h2>
				</ModalHeader>

				{isLoadingWonAuctions && (
					<div className="flex justify-center py-8">
						<MiniSpinner color="#2e5bff" size="30" />
					</div>
				)}
				{wonAuctionsError && (
					<div className="flex flex-col items-center py-12">
						<p className="text-lg">
							{((wonAuctionsError as AxiosError).response?.data as { message: string }).message ||
								"No won auctions found."}
						</p>
					</div>
				)}

				{wonAuctions && wonAuctions.data.wonAuctions.length > 0 && (
					<div className="flex flex-col gap-4 py-4">
						{wonAuctions.data.wonAuctions.map((auction) => (
							<div
								key={auction.id}
								className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200"
							>
								<div className="mb-4 md:mb-0">
									<h3 className="text-xl font-semibold text-gray-800 mb-2">{auction.title}</h3>
									<div className="flex items-center gap-2">
										<span className="text-gray-600">Current Price:</span>
										<span className="text-primary text-lg font-semibold">
											{currencyFormatter(auction.currentPrice)}
										</span>
									</div>
								</div>

								<div className="flex items-center gap-3">
									<Link href={`/auctions/${auction.id}`}>
										<button className="text-primary bg-white hover:bg-primary/5 font-medium py-2 px-5 border-2 border-primary rounded-md transition-colors duration-200">
											View Details
										</button>
									</Link>
									<Link href={`/checkout/${auction.id}`}>
										<button className="text-white bg-primary hover:bg-primary/90 font-medium py-2 px-5 rounded-md transition-colors duration-200">
											Checkout
										</button>
									</Link>
								</div>
							</div>
						))}
					</div>
				)}
			</ModalContent>
		</Modal>
	);
};

export default WonAuctionsModal;
