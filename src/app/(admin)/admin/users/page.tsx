"use client";

import UsersTable from "@/components/UsersTable";
import { useUser } from "@/hooks/useUser";

const UsersPage = () => {
	const { allUsers } = useUser();
	const users = allUsers?.data.users || [];

	return (
		<div className="p-6">
			<h1 className="text-2xl font-semibold mb-4">Manage Users</h1>
			<UsersTable users={users} />
		</div>
	);
};

export default UsersPage;
