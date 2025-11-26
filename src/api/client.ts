export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

const BASE_URL = ''; // Set your API base URL here when available

async function request<T>(
  path: string,
  method: HttpMethod,
  options: {
    body?: unknown;
    headers?: Record<string, string>;
    signal?: AbortSignal;
  } = {},
): Promise<T> {
  const url = `${BASE_URL}${path}`;

  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  if (!response.ok) {
    // TODO: centralize error handling / logging as needed
    const errorText = await response.text().catch(() => '');
    throw new Error(
      `Request failed with status ${response.status}: ${errorText || response.statusText}`,
    );
  }

  // Allow empty responses
  if (response.status === 204) {
    return undefined as unknown as T;
  }

  return (await response.json()) as T;
}

export function apiGet<T>(path: string, options?: Omit<Parameters<typeof request<T>>[2], 'body'>) {
  return request<T>(path, 'GET', options);
}

export function apiPost<TResponse, TBody = unknown>(
  path: string,
  body: TBody,
  options?: Omit<Parameters<typeof request<TResponse>>[2], 'body'>,
) {
  return request<TResponse>(path, 'POST', { ...options, body });
}

export function apiPut<TResponse, TBody = unknown>(
  path: string,
  body: TBody,
  options?: Omit<Parameters<typeof request<TResponse>>[2], 'body'>,
) {
  return request<TResponse>(path, 'PUT', { ...options, body });
}

export function apiPatch<TResponse, TBody = unknown>(
  path: string,
  body: TBody,
  options?: Omit<Parameters<typeof request<TResponse>>[2], 'body'>,
) {
  return request<TResponse>(path, 'PATCH', { ...options, body });
}

export function apiDelete<T>(path: string, options?: Omit<Parameters<typeof request<T>>[2], 'body'>) {
  return request<T>(path, 'DELETE', options);
}


