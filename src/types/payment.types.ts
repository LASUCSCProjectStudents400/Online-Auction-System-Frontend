export interface MakePayment {
	email: string;
	amount: number;
	orderId: string;
}

export interface PaymentResponse {
	status: boolean;
	message: string;
	data: {
		authorization_url: string;
		access_code: string;
		reference: string;
	};
}
