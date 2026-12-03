import { orpc } from "@/shared/api/orpc";
import { onSuccess } from "@orpc/server";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLogout() {
    const queryClient = useQueryClient();

    return useMutation(
        orpc.user.logout.mutationOptions({
            onSuccess: () => {
                queryClient.clear()
            }
        })
    )
}