import { useQuery } from "@tanstack/react-query";
import { getAssistants, getTools, getCalls } from "@/lib/api";
import type { z } from "zod";
import type { commonQuerySchema, callQuerySchema } from "@/schemas/vapi";

export const useAssistants = (params?: z.infer<typeof commonQuerySchema>) => {
  return useQuery({
    queryKey: ["assistants", params],
    queryFn: () => getAssistants(params),
  });
};

export const useTools = (params?: z.infer<typeof commonQuerySchema>) => {
  return useQuery({
    queryKey: ["tools", params],
    queryFn: () => getTools(params),
  });
};

export const useCalls = (params?: z.infer<typeof callQuerySchema>) => {
  return useQuery({
    queryKey: ["calls", params],
    queryFn: () => getCalls(params),
  });
};
