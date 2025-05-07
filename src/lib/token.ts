import { OptionsType } from "cookies-next/lib/types";

export const BASE_COOKIE_CONFIG: OptionsType = {
	path: "/",
	secure: false,
	httpOnly: false,
	sameSite: "lax",
};

export const TOKEN_COOKIE_NAME = "token";

export const TOKEN_COOKIE_CONFIG: OptionsType = {
	...BASE_COOKIE_CONFIG,
	maxAge: 60 * 60 * 24 * 7, // 7 days
};
