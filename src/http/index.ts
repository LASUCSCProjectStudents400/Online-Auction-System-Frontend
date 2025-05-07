import { Login, Signup } from "@/types/auth.types";
import $http from "./xhr";

export const APILogin = async (data: Login) => await $http.post("/v1/users/login", data).then((res) => res.data);
export const APISignup = async (data: Signup) => await $http.post("/v1/users/signup", data).then((res) => res.data);
