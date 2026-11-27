import api from "./client";

export function resolveMediaUrl(path: string): string {
  const baseUrl = api.defaults.baseURL;

  if (!baseUrl) return path;

  const apiOrigin = new URL(baseUrl, window.location.origin).origin;

  return new URL(path, apiOrigin).toString();
}
