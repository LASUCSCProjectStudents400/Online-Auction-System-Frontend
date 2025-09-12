import { APICreateCategory, APIDeleteCategory, APIGetCategories } from "@/http";
import { CategoryResponse } from "@/types/category.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export const useCategory = () => {
	const queryClient = useQueryClient();

	const {
		data: categories,
		isLoading: isLoadingCategories,
		error: errorCategories,
	} = useQuery<CategoryResponse>({
		queryKey: ["categories"],
		queryFn: APIGetCategories,
	});

	const { mutate: createCategory, isPending: isCreatingCategory } = useMutation({
		mutationFn: APICreateCategory,
		onSuccess: () => {
			toast.success("Category created successfully");
			queryClient.invalidateQueries({ queryKey: ["categories"] });
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Failed to create category";
			toast.error(errorMessage);
		},
	});

	const { mutate: deleteCategory, isPending: isDeletingCategory } = useMutation({
		mutationFn: (categoryId: string) => APIDeleteCategory(categoryId),
		onSuccess: () => {
			toast.success("Category deleted successfully");
			queryClient.invalidateQueries({ queryKey: ["categories"] });
		},
		onError: (error: AxiosError) => {
			const errorMessage = (error.response?.data as { message: string }).message || "Failed to delete category";
			toast.error(errorMessage);
		},
	});

	return {
		categories,
		isLoadingCategories,
		errorCategories,
		createCategory,
		isCreatingCategory,
		deleteCategory,
		isDeletingCategory,
	};
};
