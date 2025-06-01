"use client";
import { useEffect, useState } from "react";

export const useCountdown = (endTime: string) => {
	// Initialize with null to avoid hydration mismatch
	const [timeLeft, setTimeLeft] = useState<string | null>(null);

	useEffect(() => {
		const calculateTimeLeft = () => {
			const now = new Date().getTime();
			const end = new Date(endTime).getTime();
			const diff = end - now;

			if (diff <= 0) return "Ended";

			const days = Math.floor(diff / (1000 * 60 * 60 * 24));
			const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
			const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
			const seconds = Math.floor((diff % (1000 * 60)) / 1000);

			// Always show seconds for real-time updates
			if (days > 0) return `${days}d ${hours}h ${minutes}m ${seconds}s`;
			if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
			return `${minutes}m ${seconds}s`;
		};

		// Set initial value on client
		setTimeLeft(calculateTimeLeft());

		const interval = setInterval(() => {
			const newTimeLeft = calculateTimeLeft();
			setTimeLeft(newTimeLeft);

			// Clear interval when countdown ends
			if (newTimeLeft === "Ended") {
				clearInterval(interval);
			}
		}, 1000);

		return () => clearInterval(interval);
	}, [endTime]);

	return timeLeft;
};
