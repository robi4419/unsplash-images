import { useQuery } from "@tanstack/react-query";
import { api } from "./axios.js";

export const useSearchPhotos = (searchValue) => {
  return useQuery({
    queryKey: ["photos", searchValue],
    queryFn: async () => {
      const { data } = await api.get("/search/photos", {
        params: { query: searchValue },
      });
      return data;
    },
  });
};
