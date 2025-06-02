export interface Bid {
	id: string;
	amount: number;
	createdAt: string;
	userId: string;
	auctionId: string;
	user: {
		id: string;
		name: string;
		email: string;
		role: string;
		avatar: string | null;
		phone: string | null;
	};
	auction: {
		id: string;
		title: string;
		status: string;
		createdAt: string;
		currentPrice: number;
		highestBidderId: string | null;
	};
}

export interface BidHistoryResponse {
	status: string;
	data: Bid[];
}

export interface BidHistoryResponse {
	status: string;
	data: Bid[];
}
