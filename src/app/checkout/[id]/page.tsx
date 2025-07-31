"use client";

import CustomLayout from "@/components/CustomLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuctions } from "@/hooks/useAuction";
import { useOrder } from "@/hooks/useOrder";
import { useUser } from "@/hooks/useUser";
import { CreateOrder } from "@/types/order.types";
import MiniSpinner from "@/ui/MiniSpinner";
import { currencyFormatter } from "@/utils";
import React from "react";
import { useForm } from "react-hook-form";

const CheckoutPage = ({ params }: { params: { id: string } }) => {
	const { user } = useUser();
	const userData = user?.data.user;

	const auctionId = params.id;
	const { auction } = useAuctions({ auctionId });
	const auctionData = auction?.data.auction;

	const { createOrder, isCreatingOrder, initPayment } = useOrder();

	const {
		handleSubmit,
		register,
		formState: { errors },
		watch,
	} = useForm<CreateOrder>({
		defaultValues: {
			fullName: userData?.name || "",
			phone: userData?.phone || "",
			deliveryMethod: "PICKUP",
		},
	});

	const deliveryMethod = watch("deliveryMethod");

	const onSubmit = (data: CreateOrder) => {
		const orderData: CreateOrder = {
			...data,
			auctionId,
		};

		createOrder(orderData);
		initPayment({ amount: auctionData?.currentPrice as number, email: userData?.email as string });
	};

	return (
		<CustomLayout>
			<ProtectedRoute>
				<div className="pt-32 pb-10 px-5 md:px-10 lg:px-20">
					<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10">Checkout</h1>

					<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col lg:flex-row gap-10">
						{/* Left: Form */}
						<div className="w-full lg:w-2/3 space-y-6">
							<div>
								<label className="block text-sm font-medium">Full Name</label>
								<input
									type="text"
									{...register("fullName", { required: "Name is required" })}
									className={`mt-1 w-full px-3 py-2 border rounded-md ${
										errors.fullName ? "border-red-500" : "border-gray-300"
									}`}
								/>
								{errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
							</div>

							<div>
								<label className="block text-sm font-medium">Phone Number</label>
								<input
									type="tel"
									{...register("phone", { required: "Phone number is required" })}
									className={`mt-1 w-full px-3 py-2 border rounded-md ${
										errors.phone ? "border-red-500" : "border-gray-300"
									}`}
								/>
								{errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
							</div>

							<div>
								<label className="block text-sm font-medium">Delivery Method - Choose either Delivery or Pickup</label>
								<select
									{...register("deliveryMethod", { required: "Delivery method is required" })}
									className={`mt-1 w-full px-3 py-2 border rounded-md ${
										errors.deliveryMethod ? "border-red-500" : "border-gray-300"
									}`}
								>
									<option value="">Select Delivery Method</option>
									<option value="PICKUP">Pickup</option>
									<option value="DELIVERY">Delivery</option>
								</select>
								{errors.deliveryMethod && <p className="text-red-500 text-sm">{errors.deliveryMethod.message}</p>}
							</div>

							{/* Conditional Fields for Delivery */}
							{deliveryMethod === "DELIVERY" && (
								<>
									<div>
										<label className="block text-sm font-medium">Address</label>
										<input
											type="text"
											{...register("address", { required: "Address is required" })}
											className={`mt-1 w-full px-3 py-2 border rounded-md ${
												errors.address ? "border-red-500" : "border-gray-300"
											}`}
										/>
										{errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
									</div>

									<div>
										<label className="block text-sm font-medium">City</label>
										<input
											type="text"
											{...register("city", { required: "City is required" })}
											className={`mt-1 w-full px-3 py-2 border rounded-md ${
												errors.city ? "border-red-500" : "border-gray-300"
											}`}
										/>
										{errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
									</div>

									<div>
										<label className="block text-sm font-medium">State</label>
										<input
											type="text"
											{...register("state", { required: "State is required" })}
											className={`mt-1 w-full px-3 py-2 border rounded-md ${
												errors.state ? "border-red-500" : "border-gray-300"
											}`}
										/>
										{errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}
									</div>

									<div>
										<label className="block text-sm font-medium">Country</label>
										<input
											type="text"
											{...register("country", { required: "Country is required" })}
											className={`mt-1 w-full px-3 py-2 border rounded-md ${
												errors.country ? "border-red-500" : "border-gray-300"
											}`}
										/>
										{errors.country && <p className="text-red-500 text-sm">{errors.country.message}</p>}
									</div>
								</>
							)}
						</div>

						{/* Right: Order Summary */}
						<div className="w-full h-fit lg:w-1/3 border rounded-lg p-6 shadow-sm bg-gray-50">
							<h2 className="text-xl font-semibold mb-4">Order Summary</h2>

							<div className="flex justify-between text-sm mb-5">
								<p className="text-lg font-medium">{auctionData?.title}</p>
								<p>{currencyFormatter(auctionData?.currentPrice as number)}</p>
							</div>

							<button
								type="submit"
								className="w-full bg-primary text-white py-3 rounded-md hover:bg-primary-dark font-medium flex items-center justify-center space-x-2"
							>
								<span>Proceed to Payment</span>
								{isCreatingOrder && <MiniSpinner />}
							</button>
						</div>
					</form>
				</div>
			</ProtectedRoute>
		</CustomLayout>
	);
};

export default CheckoutPage;
