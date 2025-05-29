import { APIGetBidHistoryByAuctionId, APIPlaceBid } from "@/http";
import { SingleBidResponse } from "@/types/bid.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useBid = ({ reset, auctionId }: { reset?: () => void; auctionId?: { auctionId: string } }) => {
	const queryClient = useQueryClient();

	const { mutate: placeBid, isPending: isPlacingBid } = useMutation({
		mutationFn: ({ auctionId, amount }: { auctionId: string; amount: number }) => APIPlaceBid(auctionId, amount),
		onSuccess: () => {
			toast.success("Bid placed successfully!");

			queryClient.invalidateQueries({
				queryKey: ["auctions"],
			});
		},
		onError: (error: AxiosError) => {
			const errorMessage =
				(error.response?.data as { message: string }).message || "An error occurred while placing the bid.";
			toast.error(errorMessage);
		},
		onSettled: () => {
			if (reset) {
				reset();
			}
		},
	});

	const {
		data: bidHistory,
		isLoading: isLoadingBidHistory,
		error: bidHistoryError,
	} = useQuery<SingleBidResponse>({
		queryKey: ["bidHistory"],
		queryFn: () => APIGetBidHistoryByAuctionId(auctionId?.auctionId as string),
		enabled: !!auctionId?.auctionId,
	});

	return { placeBid, isPlacingBid, bidHistory, isLoadingBidHistory, bidHistoryError };
};
