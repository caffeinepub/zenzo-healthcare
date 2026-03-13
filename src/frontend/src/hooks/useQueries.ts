import { useMutation, useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetEventsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["events", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEventsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllSpeakers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["speakers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSpeakers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      companyName: string;
      contactName: string;
      email: string;
      phone: string;
      message: string;
      numEmployees: bigint;
    }) => {
      if (!actor) throw new Error("Not connected");
      const timestamp = BigInt(Date.now()) * 1_000_000n;
      return actor.submitPartnershipInquiry(
        data.companyName,
        data.contactName,
        data.email,
        data.phone,
        data.message,
        data.numEmployees,
        timestamp,
      );
    },
  });
}
