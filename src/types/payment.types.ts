export interface MakePayment {
	email: string;
	amount: number;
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
