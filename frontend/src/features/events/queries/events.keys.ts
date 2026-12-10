export const eventKeys = {
  all: ["events"] as const,

  list: (status?: string, search?: string) =>
    [...eventKeys.all, { status, search }] as const,

  details: () => [...eventKeys.all, "detail"] as const,

  detail: (id: string) => [...eventKeys.details(), id] as const,

  background: (id: string) => [...eventKeys.all, "background", id] as const,
};
