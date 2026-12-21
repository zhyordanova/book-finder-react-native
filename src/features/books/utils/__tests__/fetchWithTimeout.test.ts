import { fetchWithTimeout, RequestTimeoutError } from '../fetchWithTimeout';

describe('fetchWithTimeout', () => {
  it('throws RequestTimeoutError after timeout', async () => {
    jest.useFakeTimers();
    const originalFetch = globalThis.fetch;
    globalThis.fetch = jest.fn(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new Error('Aborted'));
          });
        }),
    ) as typeof fetch;

    const request = fetchWithTimeout('https://example.com', undefined, 100);
    jest.advanceTimersByTime(100);

    await expect(request).rejects.toBeInstanceOf(RequestTimeoutError);
    globalThis.fetch = originalFetch;
    jest.useRealTimers();
  });

  it('clears timeout after successful fetch', async () => {
    jest.useFakeTimers();
    const originalFetch = globalThis.fetch;
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
    } as unknown as Response);

    await expect(
      fetchWithTimeout('https://example.com', undefined, 100),
    ).resolves.toBeDefined();

    expect(jest.getTimerCount()).toBe(0);
    globalThis.fetch = originalFetch;
    jest.useRealTimers();
  });
});
