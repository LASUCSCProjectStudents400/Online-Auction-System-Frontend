import { APIDeleteAuction, APIGetAuctionById, APIGetAuctions, APIGetWonAuctions } from "@/http";
import { AuctionResponse, SingleAuctionResponse, WonAuction } from "@/types/auction.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useAuctions = ({
	auctionId,
	categoryName,
	sellerId,
}: {
	auctionId?: string;
	categoryName?: string;
	sellerId?: string;
}) => {
	const queryClient = useQueryClient();

	const {
		data: auctions,
		isLoading: isLoadingAuctions,
		error: auctionsError,
	} = useQuery<AuctionResponse>({
		queryKey: categoryName || sellerId ? ["auctions", { categoryName, sellerId }] : ["auctions"],
		queryFn: () => APIGetAuctions(categoryName, sellerId),
		enabled: !auctionId, // Only fetch auctions if auctionId is not provided
	});

	const {
		data: wonAuctions,
		isLoading: isLoadingWonAuctions,
		error: wonAuctionsError,
	} = useQuery<WonAuction>({
		queryKey: ["wonAuctions"],
		queryFn: APIGetWonAuctions,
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

	const { mutate: deleteAuction, isPending: isDeletingAuction } = useMutation({
		mutationFn: (auctionId: string) => APIDeleteAuction(auctionId),
		onSuccess: () => {
			toast.success("Auction deleted successfully");
			queryClient.invalidateQueries({ queryKey: ["auctions"] });
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Failed to delete auction";
			toast.error(errorMessage);
		},
	});

	return {
		auctions,
		isLoadingAuctions,
		auctionsError,
		auction,
		isLoadingSingleAuction,
		singleAuctionError,
		deleteAuction,
		isDeletingAuction,
		wonAuctions,
		isLoadingWonAuctions,
		wonAuctionsError,
	};
};
