import { APIGetAuctionById, APIGetAuctions } from "@/http";
import { AuctionResponse, SingleAuctionResponse } from "@/types/auction.types";
import { useQuery } from "@tanstack/react-query";

export const useAuctions = (auctionId?: string) => {
	const {
		data: auctions,
		isLoading: isLoadingAuctions,
		error: auctionsError,
	} = useQuery<AuctionResponse>({
		queryKey: ["auctions"],
		queryFn: APIGetAuctions,
	});

	const {
		data: auction,
		isLoading: isLoadingSingleAuction,
		error: singleAuctionError,
	} = useQuery<SingleAuctionResponse>({
		queryKey: ["auction", auctionId],
		queryFn: () => APIGetAuctionById(auctionId as string),
	});

	return { auctions, isLoadingAuctions, auctionsError, auction, isLoadingSingleAuction, singleAuctionError };
};
