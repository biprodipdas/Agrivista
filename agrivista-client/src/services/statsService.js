import api from "@/lib/api";

export const getPlatformStats = async () => {
  const response = await api.get("/platform-stats");
  return response.data.stats;
};