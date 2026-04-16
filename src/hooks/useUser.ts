import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../feature/login/service/loginService";

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getCurrentUser,
  });
};