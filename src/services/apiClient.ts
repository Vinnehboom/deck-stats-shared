import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
}

export class ApiClient {
  private client: AxiosInstance;

  constructor(config: ApiClientConfig) {
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response && error.response.status === 401) {
          console.error("Unauthorized, redirecting...");
        }
        console.error(error);
        return Promise.reject(error);
      }
    );
  }

  async get<T = any>(
    url: string,
    userToken: string,
    gameId: string,
    params: Record<string, any> = {}
  ) {
    const config: AxiosRequestConfig = {
      params,
      headers: { FIREBASE_ID_TOKEN: userToken },
    };
    return this.client.get<T>(`/${gameId}/${url}`, config);
  }

  async post<T = any>(url: string, userToken: string, gameId: string, data: any) {
    return this.client.post<T>(`/${gameId}/${url}`, data, {
      headers: { FIREBASE_ID_TOKEN: userToken },
    });
  }

  async put<T = any>(url: string, userToken: string, gameId: string, data: any) {
    return this.client.put<T>(`/${gameId}/${url}`, data, {
      headers: { FIREBASE_ID_TOKEN: userToken },
    });
  }

  async delete<T = any>(url: string, userToken: string, gameId: string, data: Record<string, any> = {}) {
    return this.client.delete<T>(`/${gameId}/${url}`, {
      headers: { FIREBASE_ID_TOKEN: userToken },
      data,
    });
  }
}

// Default instance - can be configured by consumer
let defaultApiClient: ApiClient | null = null;

export const configureApiClient = (config: ApiClientConfig): ApiClient => {
  defaultApiClient = new ApiClient(config);
  return defaultApiClient;
};

export const getApiClient = (): ApiClient => {
  if (!defaultApiClient) {
    throw new Error(
      "API client not configured. Call configureApiClient() before using the API."
    );
  }
  return defaultApiClient;
};

export const apiService = {
  get: (url: string, userToken: string, gameId: string, params = {}) =>
    getApiClient().get(url, userToken, gameId, params),
  post: (url: string, userToken: string, gameId: string, data: any) =>
    getApiClient().post(url, userToken, gameId, data),
  put: (url: string, userToken: string, gameId: string, data: any) =>
    getApiClient().put(url, userToken, gameId, data),
  delete: (url: string, userToken: string, gameId: string, data = {}) =>
    getApiClient().delete(url, userToken, gameId, data),
};
