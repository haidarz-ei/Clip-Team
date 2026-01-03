import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertClip } from "@shared/routes";

export function useClips(filters?: { search?: string; category?: string }) {
  return useQuery({
    queryKey: [api.clips.list.path, filters],
    queryFn: async () => {
      // Build query string manually since buildUrl handles path params
      let url = api.clips.list.path;
      if (filters) {
        const params = new URLSearchParams();
        if (filters.search) params.append("search", filters.search);
        if (filters.category) params.append("category", filters.category);
        url += `?${params.toString()}`;
      }
      
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch clips");
      return api.clips.list.responses[200].parse(await res.json());
    },
  });
}

export function useClip(id: number) {
  return useQuery({
    queryKey: [api.clips.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.clips.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch clip");
      return api.clips.get.responses[200].parse(await res.json());
    },
  });
}

export function useCreateClip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertClip) => {
      const validated = api.clips.create.input.parse(data);
      const res = await fetch(api.clips.create.path, {
        method: api.clips.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.clips.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create clip");
      }
      return api.clips.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.clips.list.path] }),
  });
}

export function useDeleteClip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.clips.delete.path, { id });
      const res = await fetch(url, { 
        method: api.clips.delete.method, 
        credentials: "include" 
      });
      if (!res.ok) throw new Error("Failed to delete clip");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.clips.list.path] }),
  });
}
