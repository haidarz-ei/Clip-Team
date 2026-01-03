import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertSubscription } from "@shared/routes";

export function useMySubscription() {
  return useQuery({
    queryKey: [api.subscriptions.mySubscription.path],
    queryFn: async () => {
      const res = await fetch(api.subscriptions.mySubscription.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch subscription");
      // Could be null/undefined if no sub
      const data = await res.json();
      return api.subscriptions.mySubscription.responses[200].parse(data);
    },
  });
}

export function useCreateSubscription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertSubscription) => {
      const validated = api.subscriptions.create.input.parse(data);
      const res = await fetch(api.subscriptions.create.path, {
        method: api.subscriptions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.subscriptions.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create subscription");
      }
      return api.subscriptions.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.subscriptions.mySubscription.path] }),
  });
}
