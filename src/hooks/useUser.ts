import { APIDeleteUser, APIGetAllUsers, APIGetUser } from "@/http";
import { UserResponse, UsersResponse } from "@/types/auth.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useUser = () => {
	const queryClient = useQueryClient();
	const {
		data: user,
		isLoading,
		error,
	} = useQuery<UserResponse>({
		queryKey: ["user"],
		queryFn: APIGetUser,
	});

	const {
		data: allUsers,
		isLoading: isLoadingAllUsers,
		error: allUsersError,
	} = useQuery<UsersResponse>({
		queryKey: ["all-users"],
		queryFn: APIGetAllUsers,
	});

	const { mutate: deleteUser, isPending: isDeletingUser } = useMutation({
		mutationFn: APIDeleteUser,
		onSuccess: () => {
			toast.success("User deleted successfully");
			queryClient.invalidateQueries({ queryKey: ["all-users"] });
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Failed to delete user";
			toast.error(errorMessage);
		},
	});

	return { user, isLoading, error, allUsers, isLoadingAllUsers, allUsersError, deleteUser, isDeletingUser };
};
