import { APIPlaceBid } from "@/http";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useBid = (reset?: { reset?: () => void }) => {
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
			if (reset?.reset) {
				reset.reset();
			}
		},
	});

	return { placeBid, isPlacingBid };
};
