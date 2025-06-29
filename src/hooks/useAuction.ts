import { APIGetAuctionById, APIGetAuctions } from "@/http";
import { AuctionResponse, SingleAuctionResponse } from "@/types/auction.types";
import { useQuery } from "@tanstack/react-query";

export const useAuctions = ({ auctionId, categoryName }: { auctionId?: string; categoryName?: string }) => {
	const {
		data: auctions,
		isLoading: isLoadingAuctions,
		error: auctionsError,
	} = useQuery<AuctionResponse>({
		queryKey: categoryName ? ["auctions", categoryName] : ["auctions"],
		queryFn: () => APIGetAuctions(categoryName),
		enabled: !auctionId, // Only fetch auctions if auctionId is not provided
	});

	const {
		data: auction,
		isLoading: isLoadingSingleAuction,
		error: singleAuctionError,
	} = useQuery<SingleAuctionResponse>({
		queryKey: ["auction", auctionId],
		queryFn: () => APIGetAuctionById(auctionId as string),
		enabled: !!auctionId, // Only fetch single auction if auctionId is provided
	});

	return { auctions, isLoadingAuctions, auctionsError, auction, isLoadingSingleAuction, singleAuctionError };
};
