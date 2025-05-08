export interface Auction {
	id: string;
	title: string;
	description: string;
	image: string;
	startingPrice: number;
	currentPrice: number;
	startTime: string;
	endTime: string;
	status: "LIVE" | "ENDED" | "UPCOMING";
	createdAt: string;
	updatedAt: string;
	highestBidderId: string | null;
	seller: { id: string; name: string; avatar: string | null };
	winner: { id: string; name: string; avatar: string | null };
	category: { id: string; name: string };
}

export type AuctionResponse = ApiResponse<{ auctions: Auction[] }>;
