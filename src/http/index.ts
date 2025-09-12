import { UpdatePassword, Login, Signup, UpdateUser } from "@/types/auth.types";
import $http from "./xhr";
import { CreateOrder } from "@/types/order.types";
import { MakePayment } from "@/types/payment.types";

// Auth
export const APIGetUser = async () => await $http.get("/v1/users/me").then((res) => res.data);
export const APILogin = async (data: Login) => await $http.post("/v1/users/login", data).then((res) => res.data);
export const APISignup = async (data: Signup) => await $http.post("/v1/users/signup", data).then((res) => res.data);
export const APILogout = async () => await $http.get("/v1/users/logout").then((res) => res.data);
export const APIUpdateMe = async (data: UpdateUser) =>
	await $http.patch("/v1/users/updateMe", data).then((res) => res.data);
export const APIUpdatePassword = async (data: UpdatePassword) =>
	await $http.patch("/v1/users/updateMyPassword", data).then((res) => res.data);
export const APIForgotPassword = async (email: string) =>
	await $http.post("/v1/users/forgotPassword", { email }).then((res) => res.data);
export const APIResetPassword = async (data: { password: string; resetToken: string }) =>
	await $http.patch(`/v1/users/resetPassword/${data.resetToken}`, data).then((res) => res.data);
export const APIVerifyEmail = async (token: string) =>
	await $http.get(`/v1/users/verifyEmail/${token}`).then((res) => res.data);
export const APIGetWonAuctions = async () => await $http.get("/v1/users/wonAuctions").then((res) => res.data);

// Users
export const APIGetAllUsers = async () => await $http.get("/v1/users").then((res) => res.data);
export const APIDeleteUser = async (userId: string) =>
	await $http.delete(`/v1/users/${userId}`).then((res) => res.data);

// Auctions
export const APIGetAuctions = async (categoryName?: string, sellerId?: string) => {
	const queryParams = new URLSearchParams();

	if (categoryName) queryParams.append("category", categoryName);
	if (sellerId) queryParams.append("sellerId", sellerId);

	const queryString = queryParams.toString();

	return await $http.get(`/v1/auctions${queryString ? `?${queryString}` : ""}`).then((res) => res.data);
};

export const APIGetAuctionById = async (id: string) => await $http.get(`/v1/auctions/${id}`).then((res) => res.data);
export const APICreateAuction = async (data: FormData) =>
	await $http.post("/v1/auctions/create", data).then((res) => res.data);
export const APIDeleteAuction = async (auctionId: string) =>
	await $http.delete(`/v1/auctions/${auctionId}`).then((res) => res.data);

// Bids
export const APIPlaceBid = async (auctionId: string, amount: number) =>
	await $http.post(`/v1/bids/create`, { amount, auctionId }).then((res) => res.data);
export const APIGetBidHistoryByAuctionId = async (auctionId: string) =>
	await $http.get(`/v1/bids/history/${auctionId}`).then((res) => res.data);
export const APIGetBidHistory = async () => await $http.get("/v1/bids/history").then((res) => res.data);
export const APIGetAllBids = async () => await $http.get("/v1/bids").then((res) => res.data);

// Categories
export const APIGetCategories = async () => await $http.get("/v1/categories").then((res) => res.data);
export const APICreateCategory = async (data: { name: string }) =>
	await $http.post("/v1/categories/create", data).then((res) => res.data);
export const APIDeleteCategory = async (categoryId: string) =>
	await $http.delete(`/v1/categories/${categoryId}`).then((res) => res.data);

// Orders
export const APICreateOrder = async (data: CreateOrder) => await $http.post("/v1/orders", data).then((res) => res.data);

// Payment
export const APIInitializePayment = async (data: MakePayment) =>
	await $http.post("/v1/payments/initialize-payment", data).then((res) => res.data);
export const APIVerifyPayment = async (reference: string) =>
	await $http.get(`/v1/payments/verify/${reference}`).then((res) => res.data);
