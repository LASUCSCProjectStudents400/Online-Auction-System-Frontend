"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { deleteCookie, getCookie } from "cookies-next";
import { jwtDecode, JwtPayload } from "jwt-decode";
import toast from "react-hot-toast";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
	const router = useRouter();

	useEffect(() => {
		const token = getCookie("token");
		console.log("Token:", token);

		if (!token) {
			toast.error("You must be logged in to access this page.");
			router.push("/login?redirect=" + encodeURIComponent(window.location.pathname));
			return;
		}

		if (token) {
			const tokenJWT = token as string;
			const decodedToken: JwtPayload = jwtDecode(tokenJWT);

			// Check if token is expired
			if (decodedToken.exp && decodedToken.exp * 1000 < Date.now()) {
				deleteCookie("token");
				toast.error("Session expired. Please login again.");
				router.push("/login?redirect=" + encodeURIComponent(window.location.pathname));
				return;
			}
		}
	}, [router]);

	return <div>{children}</div>;
};

export default ProtectedRoute;
