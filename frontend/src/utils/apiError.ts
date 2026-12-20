import axios from "axios";

interface ApiErrorResponse {
  message?: string;
  errors?: Array<{
    message?: string;
  }>;
}

export const getApiErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;

    if (data?.errors?.length) {
      return data.errors
        .map((item) => item.message)
        .filter(Boolean)
        .join(", ");
    }

    if (data?.message) {
      return data.message;
    }

    if (!error.response) {
      return "Unable to connect to the server. Check your connection and try again.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};
