import { APICreateOrder, APIInitializePayment, APIVerifyPayment } from "@/http";
import { PaymentResponse } from "@/types/payment.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useUser } from "./useUser";

export const useOrder = ({ reference }: { reference?: string }) => {
	const router = useRouter();
	const { user } = useUser();
	const userData = user?.data.user;
	const queryClient = useQueryClient();

	const { mutate: createOrder, isPending: isCreatingOrder } = useMutation({
		mutationFn: APICreateOrder,
		onSuccess: (orderResponse) => {
			toast.success("Order created successfully");

			// After order is created, initialize payment with order ID
			initPayment({
				amount: orderResponse.data.amount,
				email: userData?.email as string,
				orderId: orderResponse.data.id, // Pass order ID
			});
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

			localStorage.setItem("paymentReference", data.data.reference);

			if (!newTab || newTab.closed) {
				window.location.href = data.data.authorization_url;
			} else {
				router.push("/auctions");
			}
			queryClient.invalidateQueries({ queryKey: ["wonAuctions"] });
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string })?.message || "Failed to initialize payment";
			toast.error(errorMessage);
		},
	});

	const { data: verifyPayment } = useQuery<PaymentResponse>({
		queryKey: ["verifyPayment"],
		queryFn: () => APIVerifyPayment(reference as string),
		enabled: !!reference, // Only run this query if reference is provided
	});

	return { createOrder, isCreatingOrder, initPayment, isInitializingPayment, verifyPayment };
};
