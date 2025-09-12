"use client";

import React from "react";
import { formatDate } from "@/utils";
import { User } from "@/types/auth.types";
import { useUser } from "@/hooks/useUser";

interface UsersTableProps {
	users: User[];
}

const UsersTable = ({ users }: UsersTableProps) => {
	const { deleteUser, isDeletingUser } = useUser();

	return (
		<div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
			<table className="w-full text-left border-collapse">
				<thead className="bg-gray-100 text-gray-700 text-sm">
					<tr>
						<th className="px-4 py-2 border-b">#</th>
						<th className="px-4 py-2 border-b">Name</th>
						<th className="px-4 py-2 border-b">Email</th>
						<th className="px-4 py-2 border-b">Role</th>
						<th className="px-4 py-2 border-b">Created At</th>
						<th className="px-4 py-2 border-b">Actions</th>
					</tr>
				</thead>
				<tbody>
					{users && users.length > 0 ? (
						users.map((user, index) => (
							<tr key={user.id} className="hover:bg-gray-50 transition-colors">
								<td className="px-4 py-2 border-b">{index + 1}</td>
								<td className="px-4 py-2 border-b">{user.name}</td>
								<td className="px-4 py-2 border-b">{user.email}</td>
								<td className="px-4 py-2 border-b">
									{user.role === "ADMIN" ? (
										<span className="text-purple-600 bg-purple-100 px-2 py-1 rounded-full text-xs">Admin</span>
									) : user.role === "SELLER" ? (
										<span className="text-blue-600 bg-blue-100 px-2 py-1 rounded-full text-xs">Seller</span>
									) : (
										<span className="text-green-600 bg-green-100 px-2 py-1 rounded-full text-xs">Bidder</span>
									)}
								</td>
								<td className="px-4 py-2 border-b">{formatDate(user.createdAt)}</td>
								<td className="px-4 py-2 border-b">
									<div className="flex gap-3">
										<button
											onClick={() => deleteUser(user.id)}
											disabled={isDeletingUser}
											className="text-red-600 hover:underline"
										>
											{isDeletingUser ? "Deleting..." : "Delete"}
										</button>
									</div>
								</td>
							</tr>
						))
					) : (
						<tr>
							<td colSpan={6} className="text-center text-gray-500 py-6 text-sm">
								No users found
							</td>
						</tr>
					)}
				</tbody>
			</table>
		</div>
	);
};

export default UsersTable;
