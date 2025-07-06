"use client";

import { APIForgotPassword, APILogout, APIResetPassword, APIUpdateMe, APIUpdatePassword } from "@/http";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { deleteCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useUser } from "./useUser";

export const useAuth = (reset?: { reset?: () => void }) => {
	const { user } = useUser();
	const queryClient = useQueryClient();
	const router = useRouter();

	// Update Password
	const { mutate: updatePassword, isPending: isUpdatingPassword } = useMutation({
		mutationFn: APIUpdatePassword,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["user"],
			});

			toast.success("Password updated successfully");
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Something went wrong";
			toast.error(errorMessage);
		},
		onSettled: () => {
			if (reset?.reset) {
				reset.reset();
			}
		},
	});

	// Update Me
	const { mutate: updateMe, isPending: isUpdatingMe } = useMutation({
		mutationFn: APIUpdateMe,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["user"],
			});

			toast.success("Updated successfully");
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Something went wrong";
			toast.error(errorMessage);
		},
		onSettled: () => {
			if (reset?.reset) {
				reset.reset();
			}
		},
	});

	// Forgot Password
	const { mutate: forgotPassword, isPending: isPendingForgotPassword } = useMutation({
		mutationFn: APIForgotPassword,
		onSuccess: (data: { status: string; message: string }) => {
			toast.success(data.message || "Password reset link sent to your email");
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Something went wrong";
			toast.error(errorMessage);
		},
		onSettled: () => {
			if (reset?.reset) {
				reset.reset();
			}
		},
	});

	// Reset Password
	const { mutate: resetPassword, isPending: isPendingResetPassword } = useMutation({
		mutationFn: APIResetPassword,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["user"],
			});

			toast.success("Password updated successfully");
			router.replace("/login");
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Something went wrong";
			toast.error(errorMessage);
		},
		onSettled: () => {
			if (reset?.reset) {
				reset.reset();
			}
		},
	});

	// Logout
	const { mutate: logout, isPending: isLoggingOut } = useMutation({
		mutationFn: APILogout,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["user"],
			});

			deleteCookie("token");

			toast.success("Logged out successfully");

			if (user?.data.user.role === "SELLER") {
				router.replace("/seller/login");
			} else if (user?.data.user.role === "BIDDER") {
				router.replace("/login");
			} else if (user?.data.user.role === "ADMIN") {
				router.replace("/admin/login");
			}

			router.replace("/login");
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Something went wrong";
			toast.error(errorMessage);

			deleteCookie("token");
			router.replace("/login");
		},
	});

	return {
		updatePassword,
		isUpdatingPassword,
		logout,
		isLoggingOut,
		forgotPassword,
		isPendingForgotPassword,
		resetPassword,
		isPendingResetPassword,
		updateMe,
		isUpdatingMe,
	};
};
