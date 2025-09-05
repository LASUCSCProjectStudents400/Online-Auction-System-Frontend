"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { APIVerifyPayment } from "@/http";
import { AxiosError } from "axios";

export default function PaymentSuccessPage({ searchParams }: { searchParams: { reference?: string } }) {
	const router = useRouter();
	const queryClient = useQueryClient();

	const reference = searchParams.reference;

	const { mutate, isPending, isError, isSuccess } = useMutation({
		mutationFn: (ref: string) => APIVerifyPayment(ref),
		onSuccess: () => {
			toast.success("Payment verified successfully ✅");
			queryClient.invalidateQueries({ queryKey: ["wonAuctions"] });
			queryClient.invalidateQueries({ queryKey: ["orders"] });

			router.replace("/auctions"); // redirect only on success
		},
		onError: (err: AxiosError) => {
			const errorMessage = (err.response?.data as { message: string })?.message || err.message || "Verification failed";
			toast.error(errorMessage);
		},
	});

	useEffect(() => {
		if (reference) {
			mutate(reference);
		}
	}, [reference, mutate]);

	return (
		<div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
			<h2 className="text-xl font-semibold mb-4">Payment Verification</h2>

			{isPending && <p>Checking transaction with Paystack — please wait…</p>}

			{isError && (
				<div className="space-y-3">
					<p className="text-red-500">Verification failed. Please try again or contact support.</p>
					<button
						onClick={() => {
							if (reference) mutate(reference);
						}}
						className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
					>
						Retry Verification
					</button>
					<button
						onClick={() => router.replace("/auctions")}
						className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
					>
						Back to Auctions
					</button>
				</div>
			)}

			{isSuccess && <p className="text-green-600">Payment successful. Redirecting…</p>}
		</div>
	);
}
