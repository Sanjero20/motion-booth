export const eventOutputKeys = {
  all: ["eventOutputs"] as const,

  lists: () => [...eventOutputKeys.all, "list"] as const,

  list: (eventId: string) => [...eventOutputKeys.lists(), eventId] as const,

  details: () => [...eventOutputKeys.all, "detail"] as const,

  detail: (outputId: string) =>
    [...eventOutputKeys.details(), outputId] as const,
};
