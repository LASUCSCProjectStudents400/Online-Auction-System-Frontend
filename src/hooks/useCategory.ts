import { APIGetCategories } from "@/http";
import { CategoryResponse } from "@/types/category.types";
import { useQuery } from "@tanstack/react-query";

export const useCategory = () => {
	const {
		data: categories,
		isLoading: isLoadingCategories,
		error: errorCategories,
	} = useQuery<CategoryResponse>({
		queryKey: ["categories"],
		queryFn: APIGetCategories,
	});

	return { categories, isLoadingCategories, errorCategories };
};
