import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";
import { deleteCookie, getCookie, setCookie } from "cookies-next";
import { jwtDecode, JwtPayload } from "jwt-decode";
import toast from "react-hot-toast";

const baseURL = process.env.NEXT_PUBLIC_BACKEND_BASE_URL;

export const config: AxiosRequestConfig = {
	baseURL,
	timeout: 30000,
	headers: {
		"Content-Type": "application/json",
	},
};

// Create new axios instance
const $http: AxiosInstance = axios.create(config);

$http.interceptors.request.use(async (config) => {
	await refreshAuthTokenLogic();

	const accessToken = getCookie("access", {});
	// const refreshToken = getCookie("refresh", {});

	// If access-token is available, add it to the Axios Authorization header
	if (accessToken) {
		config.headers["Authorization"] = `Bearer ${accessToken}`;
	}
	// if (refreshToken) {
	// 	config.headers["Cookies"] = `refreshToken=${refreshToken}`;
	// }

	// 🔥 Auto-detect FormData and set Content-Type correctly
	if (config.data instanceof FormData) {
		config.headers["Content-Type"] = "multipart/form-data";
	}

	return config;
});

export const refreshAuthTokenLogic = async () => {
	const accessTokenJWT = getCookie("access", {}) as string;
	const refreshTokenJWT = getCookie("refresh", {}) as string;

	// if access-token or refresh-token is not available, bail out
	if (!accessTokenJWT || !refreshTokenJWT) return;

	const accessToken: JwtPayload = jwtDecode(accessTokenJWT);
	const refreshToken: JwtPayload = jwtDecode(refreshTokenJWT);

	// confirm that both access-token and refresh-token have exp property
	if (!accessToken.exp || !refreshToken.exp) return;

	// Check if accessToken is expired and refreshToken has not expired
	const accessTokenIsExpired = accessToken.exp * 1000 < Date.now();
	const refreshTokenIsNotExpired = refreshToken.exp * 1000 > Date.now();

	if (accessTokenIsExpired && refreshTokenIsNotExpired) {
		try {
			const { data: response, status } = await axios.post(baseURL + "/auth/refresh/", {
				refresh: refreshTokenJWT,
			});

			if (status === 200 && response.access) {
				// update accessToken and refreshToken
				setCookie("access", response.access);
				// setCookie("refresh", response.data.refreshToken);
			}
		} catch (error) {
			deleteCookie("access");
			deleteCookie("refresh");
			const errorMessage = ((error as AxiosError).response?.data as { message: string }).message;
			toast.error(errorMessage || "Session expired. Please login again.");
		}
	}
};

export default $http;
