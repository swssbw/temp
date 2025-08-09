import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

type Config = {
  headers?: Record<string, string>;
  params?: Record<string, unknown>;
  baseURL?: string;
};

const request = async <T>(method: string, url: string, config?: Config, body?: unknown): Promise<AxiosResponse<T>> => {
  const startTime = Date.now();
  const baseURL = config?.baseURL || 'https://moa.me.kr/api';

  let responseStatus;
  const axiosConfig: AxiosRequestConfig = {
    method,
    url,
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      ...(config?.headers ?? {}),
    },
    ...(config ?? {}),
    params: config?.params,
    data: body,
  };

  try {
    const response = await axios(axiosConfig);
    responseStatus = response.status;
    return response;
  } catch (error) {
    const axiosError = error as AxiosError;
    responseStatus = axiosError.status;
    console.log(error);

    return {
      ...axiosError.response,
      status: axiosError.status,
      statusText: axiosError.message,
    } as AxiosResponse;
  } finally {
    console.log('[REQUEST]', method, url, responseStatus, 'in', `${Date.now() - startTime}ms`);
    // console.log('[REQUEST]', method, axios.getUri(axiosConfig), responseStatus, 'in', `${Date.now() - startTime}ms`);
  }
};

const get = <T>(url: string, config?: Config) => request<T>('GET', url, config);
const post = <T>(url: string, body?: unknown, config?: Config) => request<T>('POST', url, config, body);
const put = <T>(url: string, body: unknown, config?: Config) => request<T>('PUT', url, config, body);
const patch = <T>(url: string, body: unknown, config?: Config) => request<T>('PATCH', url, config, body);
const del = <T>(url: string, config?: Config) => request<T>('DELETE', url, config);

const fetcher = {
  get,
  post,
  put,
  patch,
  del,
};

export default fetcher;
