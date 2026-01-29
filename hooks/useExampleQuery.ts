import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Example: Fetching data
export function useExampleData() {
  return useQuery({
    queryKey: ["example"],
    queryFn: async () => {
      const response = await fetch("https://api.example.com/data");
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// Example: Mutation (POST/PUT/DELETE)
export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newItem: { name: string }) => {
      const response = await fetch("https://api.example.com/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newItem),
      });
      if (!response.ok) {
        throw new Error("Failed to create item");
      }
      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["items"] });
    },
  });
}
