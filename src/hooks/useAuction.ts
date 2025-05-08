import { APIGetAuctions } from "@/http";
import { AuctionResponse } from "@/types/auction.types";
import { useQuery } from "@tanstack/react-query";

export const useAuctions = () => {
	const {
		data: auctions,
		isLoading: isLoadingAuctions,
		error: auctionsError,
	} = useQuery<AuctionResponse>({
		queryKey: ["auctions"],
		queryFn: APIGetAuctions,
	});

	return { auctions, isLoadingAuctions, auctionsError };
};
