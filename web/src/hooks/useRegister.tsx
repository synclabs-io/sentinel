import { orpc } from "@/shared/api/orpc";
import { useMutation } from "@tanstack/react-query";

export function useRegister() {
  return useMutation(orpc.user.register.mutationOptions());
}