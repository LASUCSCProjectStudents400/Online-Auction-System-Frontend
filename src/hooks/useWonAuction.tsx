import { APIGetWonAuctions } from "@/http";
import { WonAuction } from "@/types/auction.types";
import { useQuery } from "@tanstack/react-query";

export const useWonAuctions = () => {
	const {
		data: wonAuctions,
		isLoading: isLoadingWonAuctions,
		error: wonAuctionsError,
		refetch: refetchWonAuctions,
	} = useQuery<WonAuction>({
		queryKey: ["wonAuctions"],
		queryFn: APIGetWonAuctions,
	});

	// Safe access to the data
	const wonAuctionsData = wonAuctions?.data || [];
	const wonAuctionsCount = wonAuctionsData.length;

	return {
		wonAuctions: wonAuctionsData,
		wonAuctionsCount,
		isLoadingWonAuctions,
		wonAuctionsError,
		refetchWonAuctions,
	};
};
