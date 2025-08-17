"use client";

import { APIVerifyEmail } from "@/http";
import { User } from "@/types/auth.types";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";
import toast from "react-hot-toast";

const VerifyEmail = ({ searchParams }: { searchParams: { token?: string } }) => {
	const token = searchParams.token || "";
	const router = useRouter();
	const hasVerified = useRef(false);

	const { mutate: verifyEmail, isPending: isVerifyingEmail } = useMutation({
		mutationFn: APIVerifyEmail,
		onSuccess: (data: { user: User }) => {
			toast.success("Email verified successfully!");

			if (data.user.role === "SELLER") {
				router.push("/seller/login");
			} else if (data.user.role === "BIDDER") {
				router.push("/login");
			} else if (data.user.role === "ADMIN") {
				router.push("/admin/login");
			}
		},
		onError: (err: AxiosError) => {
			const errorMessage = (err.response?.data as { message: string }).message;
			toast.error(errorMessage || "An error occurred while verifying your email.");
		},
	});

	useEffect(() => {
		if (token && !hasVerified.current) {
			hasVerified.current = true;
			verifyEmail(token);
		}
	}, [token, verifyEmail]);
	return (
		<div className="flex flex-col items-center justify-center space-y-5 h-screen">
			<div className="flex flex-col items-center text-center space-y-6 w-full max-w-3xl p-5 rounded-lg">
				<Image src="/images/verify-data.svg" alt="Verify Email" width={200} height={200} className="mb-4" />
				<h1 className="text-3xl font-bold">Verify Your Email</h1>
				<p className="text-gray-600">
					Please check your email for a verification link. Click on the link to verify your email address.
				</p>

				{isVerifyingEmail && (
					<div className="flex items-center space-x-2">
						<span className="text-gray-600">Verifying...</span>
						<div className="animate-spin rounded-full h-5 w-5 border-t-2 border-blue-500"></div>
					</div>
				)}
			</div>
		</div>
	);
};

export default VerifyEmail;
