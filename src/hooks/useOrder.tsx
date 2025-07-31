import { APICreateOrder, APIInitializePayment } from "@/http";
import { PaymentResponse } from "@/types/payment.types";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export const useOrder = () => {
	const router = useRouter();
	const { mutate: createOrder, isPending: isCreatingOrder } = useMutation({
		mutationFn: APICreateOrder,
		onSuccess: () => {
			toast.success("Order created successfully");
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string })?.message || "Failed to create order";
			toast.error(errorMessage);
		},
	});

	const { mutate: initPayment, isPending: isInitializingPayment } = useMutation({
		mutationFn: APIInitializePayment,
		onSuccess: (data: PaymentResponse) => {
			// redirect to payment gateway or handle payment initialization
			toast.success(data.message || "Payment initialized successfully");
			const newTab = window.open(data.data.authorization_url, "_blank");

			if (!newTab || newTab.closed) {
				window.location.href = data.data.authorization_url;
			} else {
				router.push("/auctions");
			}
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string })?.message || "Failed to initialize payment";
			toast.error(errorMessage);
		},
	});

	return { createOrder, isCreatingOrder, initPayment, isInitializingPayment };
};
