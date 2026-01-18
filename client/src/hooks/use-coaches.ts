import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertReview } from "@shared/schema";

// ============================================
// COACHES HOOKS
// ============================================

export function useCoaches(search?: string) {
  return useQuery({
    queryKey: [api.coaches.list.path, search],
    queryFn: async () => {
      const url = search 
        ? `${api.coaches.list.path}?search=${encodeURIComponent(search)}` 
        : api.coaches.list.path;
        
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch coaches");
      return api.coaches.list.responses[200].parse(await res.json());
    },
  });
}

export function useCoach(id: number) {
  return useQuery({
    queryKey: [api.coaches.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.coaches.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch coach");
      return api.coaches.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// ============================================
// REVIEWS HOOKS
// ============================================

export function useCreateReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertReview) => {
      const validated = api.reviews.create.input.parse(data);
      const res = await fetch(api.reviews.create.path, {
        method: api.reviews.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.reviews.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create review");
      }
      return api.reviews.create.responses[201].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      // Invalidate the specific coach to update rating count
      queryClient.invalidateQueries({ 
        queryKey: [api.coaches.get.path, variables.coachId] 
      });
      // Also invalidate list in case it affects sorting/display
      queryClient.invalidateQueries({ 
        queryKey: [api.coaches.list.path] 
      });
    },
  });
}
