export const simulateDelay = (ms: number): Promise<void> =>
  new Promise(resolve => {
    setTimeout(resolve, ms);
  });

export const fetchJsonWithTimeout = async <T>(
  url: string,
  options: RequestInit = {},
  timeoutMs = 5000,
): Promise<T> => {
  const controller = new AbortController();
  const timeoutHandle = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers ?? {}),
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `API error (${response.status}): ${
          response.statusText || 'Request failed'
        }`,
      );
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error(
        `Request timed out reaching ${url}. Start the mock server with "npm run api" on your machine.`,
      );
    }
    if (error instanceof Error) {
      throw new Error(
        `Unable to connect to ${url}. Ensure "npm run api" is running on port 3001. (${error.message})`,
      );
    }
    throw new Error('Unexpected network error.');
  } finally {
    clearTimeout(timeoutHandle);
  }
};
