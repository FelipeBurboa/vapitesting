import {
  assistantSchema,
  toolSchema,
  callSchema,
  type CommonQueryParams,
  type CallQueryParams,
  type Assistant,
  type Tool,
  type Call,
} from "@/schemas/vapi";

const VAPI_BASE_URL = "https://api.vapi.ai";

const getVapiHeaders = () => ({
  Authorization: `Bearer ${process.env.VAPI_TOKEN}`,
  "Content-Type": "application/json",
});

const buildQueryString = (params: Record<string, any>) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, value.toString());
    }
  });

  return searchParams.toString();
};

const vapiRequest = async <T>(
  endpoint: string,
  params?: Record<string, any>
): Promise<T> => {
  const queryString = params ? buildQueryString(params) : "";
  const url = `${VAPI_BASE_URL}${endpoint}${
    queryString ? `?${queryString}` : ""
  }`;

  const response = await fetch(url, {
    headers: getVapiHeaders(),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `VAPI API Error: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
};

export const getAssistants = async (
  params?: CommonQueryParams
): Promise<Assistant[]> => {
  const data = await vapiRequest<unknown[]>("/assistant", params);
  return data.map((item) => assistantSchema.parse(item));
};

export const getTools = async (params?: CommonQueryParams): Promise<Tool[]> => {
  const data = await vapiRequest<unknown[]>("/tool", params);
  return data.map((item) => toolSchema.parse(item));
};

export const getCalls = async (params?: CallQueryParams): Promise<Call[]> => {
  const data = await vapiRequest<unknown[]>("/call", params);
  return data.map((item) => callSchema.parse(item));
};

// Export types for convenience
export type { Assistant, Tool, Call, CommonQueryParams, CallQueryParams };
