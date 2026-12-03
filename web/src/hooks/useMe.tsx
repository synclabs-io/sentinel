import { orpc } from "@/shared/api/orpc";
import { useQuery } from "@tanstack/react-query";

export function useMe() {
    return useQuery(
        orpc.user.me.queryOptions({
            retry: false,
            staleTime: 5 * 60 * 1000,
        }),
    );
}