import { APIGetAllBids, APIGetBidHistory, APIGetBidHistoryByAuctionId, APIPlaceBid } from "@/http";
import { BidHistoryResponse } from "@/types/bid.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useBid = ({ reset, auctionId }: { reset?: () => void; auctionId?: { auctionId: string } }) => {
	const queryClient = useQueryClient();

	const { mutate: placeBid, isPending: isPlacingBid } = useMutation({
		mutationFn: ({ auctionId, amount }: { auctionId: string; amount: number }) => APIPlaceBid(auctionId, amount),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["bidHistory", auctionId?.auctionId],
			});

			toast.success("Bid placed successfully!");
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
		data: bidHistoryByAuctionId,
		isLoading: isLoadingBidHistoryByAuctionId,
		error: bidHistoryErrorByAuctionId,
	} = useQuery<BidHistoryResponse>({
		queryKey: ["bidHistory", auctionId?.auctionId],
		queryFn: () => APIGetBidHistoryByAuctionId(auctionId?.auctionId as string),
		enabled: !!auctionId?.auctionId,
	});

	const {
		data: bidHistory,
		isLoading: isLoadingBidHistory,
		error: bidHistoryError,
	} = useQuery<BidHistoryResponse>({
		queryKey: ["bidHistory"],
		queryFn: APIGetBidHistory,
	});

	const {
		data: allBids,
		isLoading: isLoadingAllBids,
		error: allBidsError,
	} = useQuery<BidHistoryResponse>({
		queryKey: ["allBids"],
		queryFn: APIGetAllBids,
	});

	const isLoading = isLoadingBidHistory || isLoadingBidHistoryByAuctionId;

	return {
		placeBid,
		isPlacingBid,
		bidHistory,
		isLoading,
		bidHistoryError,
		bidHistoryByAuctionId,
		isLoadingBidHistoryByAuctionId,
		bidHistoryErrorByAuctionId,
		allBids,
		isLoadingAllBids,
		allBidsError,
	};
};
