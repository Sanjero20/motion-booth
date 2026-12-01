import api from "@/lib/api/client";

import type {
  EventOutput,
  CreateEventOutputRequest,
} from "../../event-outputs/types/eventOutput";

export const eventOutputsApi = {
  create: async (
    eventId: string,
    request: CreateEventOutputRequest,
  ): Promise<EventOutput> => {
    const formData = new FormData();

    formData.append("image", request.image, "output.png");
    formData.append("video", request.video, "output.mp4");

    const { data } = await api.post<EventOutput>(
      `/events/${eventId}/outputs`,
      formData,
    );

    return data;
  },

  getAll: async (eventId: string): Promise<EventOutput[]> => {
    const { data } = await api.get<EventOutput[]>(`events/${eventId}/outputs`);
    return data;
  },

  getById: async (outputId: string): Promise<EventOutput> => {
    const { data } = await api.get<EventOutput>(`/outputs/${outputId}`);
    return data;
  },

  delete: async (eventId: string, outputId: string): Promise<void> => {
    await api.delete(`/events/${eventId}/outputs/${outputId}`);
  },
};
