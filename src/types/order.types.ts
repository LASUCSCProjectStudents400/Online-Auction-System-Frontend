export interface CreateOrder {
	auctionId: string;
	deliveryMethod: string;
	fullName: string;
	phone: string;
	address?: string;
	city?: string;
	state?: string;
	country?: string;
	deliveryFee?: number;
}
