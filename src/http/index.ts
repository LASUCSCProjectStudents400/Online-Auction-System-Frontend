import $http from "./xhr";

export const APILogin = async (data) => await $http.post("/api/v1/users/login", data).then((res) => res.data);
export const APISignup = async (data) => await $http.post("/api/v1/users/signup", data).then((res) => res.data);
