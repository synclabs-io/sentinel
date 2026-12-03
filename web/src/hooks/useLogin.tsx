import { orpc } from "@/shared/api/orpc";
import { useMutation } from "@tanstack/react-query";

export function useLogin() {
    return useMutation(orpc.user.login.mutationOptions());
}