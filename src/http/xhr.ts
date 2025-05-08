import axios, { AxiosInstance, AxiosRequestConfig } from "axios";
import { deleteCookie, getCookie } from "cookies-next";
import { JwtPayload, jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

const baseURL = process.env.NEXT_PUBLIC_BACKEND_BASE_URL;

export const config: AxiosRequestConfig = {
	baseURL,
	timeout: 30000,
	headers: {
		"Content-Type": "application/json",
	},
};

const navigate = () => {
	// Check if window exists to ensure we're on the client side
	if (typeof window !== "undefined") {
		window.location.href = "/login";
	}
};

// Create new axios instance
const $http: AxiosInstance = axios.create(config);

$http.interceptors.request.use(async (config) => {
	const token = getCookie("token", {});
	if (token) {
		const tokenJWT = token as string;
		const decodedToken: JwtPayload = jwtDecode(tokenJWT);

		// Check if token is expired
		if (decodedToken.exp && decodedToken.exp * 1000 < Date.now()) {
			deleteCookie("token");
			toast.error("Session expired. Please login again.");

			navigate();
			throw new axios.Cancel("Session expired. Redirecting to login.");
		}

		config.headers["Authorization"] = `Bearer ${token}`;
	}

	// 🔥 Auto-detect FormData and set Content-Type correctly
	if (config.data instanceof FormData) {
		config.headers["Content-Type"] = "multipart/form-data";
	}

	return config;
});

export default $http;
