import axios from "axios";
import { ApiResponse } from "@/types/auth";

const API_BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export async function apiRequest<T>(
  method: "GET" | "POST" | "PUT" | "DELETE",
  endpoint: string,
  data?: unknown,
  headers?: Record<string, string>
): Promise<ApiResponse<T>> {
  try {
    const response = await axios({
      method,
      url: `${API_BASE_URL}${endpoint}`,
      data,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    });

    return response.data as ApiResponse<T>;
  } catch (err: unknown) {
    if (typeof err === "object" && err !== null && "response" in err) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      if (axiosErr.response?.data?.message) {
        throw new Error(axiosErr.response.data.message);
      }
    }

    throw new Error("Something went wrong. Please try again.");
  }
}
