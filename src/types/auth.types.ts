export interface User {
	id: string;
	name: string;
	email: string;
	phone: string | null;
	role: string;
	avatar: string | null;
	isVerified: boolean;
	createdAt: string;
	updatedAt: string;
	verificationToken: string | null;
	verificationTokenExpires: string | null;
}

export type UserResponse = ApiResponse<{ user: User }>;

export type UsersResponse = ApiResponse<{ users: User[] }>;

export interface Login {
	email: string;
	password: string;
}

export interface Signup {
	name: string;
	email: string;
	password: string;
	phone?: string;
	role?: string;
}
export interface UpdateUser {
	name?: string;
	email?: string;
	phone?: string;
}
export interface UpdatePassword {
	currentPassword: string;
	newPassword: string;
}
