import "server-only";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number | null = null,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function getJson<T>(path: string): Promise<T> {
  const baseUrl = process.env.SPRING_API_BASE_URL;

  if (!baseUrl) {
    throw new ApiError("SPRING_API_BASE_URL is not configured.");
  }

  const url = `${baseUrl.replace(/\/+$/, "")}${path}`;
  const signal = AbortSignal.timeout(5000);

  let response: Response;

  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
      signal,
    });
  } catch {
    throw new ApiError(
      signal.aborted
        ? "API request timed out."
        : "Failed to connect to the API.",
    );
  }

  if (!response.ok) {
    throw new ApiError(
      `API returned HTTP ${response.status}.`,
      response.status,
    );
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiError(
      signal.aborted
        ? "API response timed out."
        : "Invalid JSON response.",
      response.status,
    );
  }
}