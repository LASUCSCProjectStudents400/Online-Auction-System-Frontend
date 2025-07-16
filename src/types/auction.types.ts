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
	bids?: {
		id: string;
		amount: number;
		createdAt: string;
		userId: string;
		auctionId: string;
		user: { id: string; name: string };
	}[];
}
export interface CreateAuction {
	title: string;
	description: string;
	categoryId: string;
	image: FileList;
	startingPrice: number;
	startTime: string;
	endTime: string;
}
export interface WonAuction {
	status: string;
	results: number;
	data: {
		wonAuctions: Auction[];
	};
}

export type SingleAuctionResponse = ApiResponse<{ auction: Auction }>;
export type AuctionResponse = ApiResponse<{ auctions: Auction[] }>;
