import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createSupportTicket,
  getSupportTickets,
  submitSupportFeedback
} from "../services/supportService";

export const SUPPORT_TICKETS_QUERY_KEY = ["support", "tickets"];

export const useSupportTickets = () => {
  const queryClient = useQueryClient();

  const ticketsQuery = useQuery({
    queryKey: SUPPORT_TICKETS_QUERY_KEY,
    queryFn: getSupportTickets
  });

  const ticketMutation = useMutation({
    mutationFn: createSupportTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUPPORT_TICKETS_QUERY_KEY });
    }
  });

  return {
    ...ticketsQuery,
    tickets: Array.isArray(ticketsQuery.data) ? ticketsQuery.data : ticketsQuery.data?.tickets || [],
    submitTicket: ticketMutation.mutateAsync,
    isSubmittingTicket: ticketMutation.isPending
  };
};

export const useSupportFeedback = () => {
  const feedbackMutation = useMutation({
    mutationFn: submitSupportFeedback
  });

  return {
    submitFeedback: feedbackMutation.mutateAsync,
    isSubmittingFeedback: feedbackMutation.isPending
  };
};
