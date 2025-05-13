import { APIGetUser } from "@/http";
import { UserResponse } from "@/types/auth.types";
import { useQuery } from "@tanstack/react-query";

export const useUser = () => {
	const {
		data: user,
		isLoading,
		error,
	} = useQuery<UserResponse>({
		queryKey: ["user"],
		queryFn: APIGetUser,
	});

	return { user, isLoading, error };
};
