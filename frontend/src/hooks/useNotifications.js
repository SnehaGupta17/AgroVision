import { useCallback, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  clearNotifications,
  deleteNotification,
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../services/notificationService";

export const NOTIFICATIONS_QUERY_KEY = ["notifications"];

const getCachedNotifications = (queryClient) =>
  queryClient.getQueryData(NOTIFICATIONS_QUERY_KEY) ?? [];

export const useNotifications = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    queryFn: getNotifications,
    enabled: false,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      queryClient.fetchQuery({
        queryKey: NOTIFICATIONS_QUERY_KEY,
        queryFn: getNotifications,
        staleTime: 5 * 60 * 1000,
      });
    }, 5 * 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, [queryClient]);

  const fetchNotifications = useCallback(() => {
    return queryClient.fetchQuery({
      queryKey: NOTIFICATIONS_QUERY_KEY,
      queryFn: getNotifications,
      staleTime: 5 * 60 * 1000,
    });
  }, [queryClient]);

  const refreshNotifications = useCallback(() => {
    return query.refetch();
  }, [query]);

  const markAsReadMutation = useMutation({
    mutationFn: markNotificationAsRead,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
      const previousNotifications = getCachedNotifications(queryClient);

      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, (current = []) =>
        current.map((notification) =>
          notification.id === id ? { ...notification, is_read: true } : notification
        )
      );

      return { previousNotifications };
    },
    onError: (_error, _id, context) => {
      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, context?.previousNotifications ?? []);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: markAllNotificationsAsRead,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
      const previousNotifications = getCachedNotifications(queryClient);

      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, (current = []) =>
        current.map((notification) => ({ ...notification, is_read: true }))
      );

      return { previousNotifications };
    },
    onError: (_error, _variables, context) => {
      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, context?.previousNotifications ?? []);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNotification,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
      const previousNotifications = getCachedNotifications(queryClient);

      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, (current = []) =>
        current.filter((notification) => notification.id !== id)
      );

      return { previousNotifications };
    },
    onError: (_error, _id, context) => {
      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, context?.previousNotifications ?? []);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    },
  });

  const clearMutation = useMutation({
    mutationFn: clearNotifications,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
      const previousNotifications = getCachedNotifications(queryClient);
      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, []);
      return { previousNotifications };
    },
    onError: (_error, _variables, context) => {
      queryClient.setQueryData(NOTIFICATIONS_QUERY_KEY, context?.previousNotifications ?? []);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    },
  });

  return {
    ...query,
    notifications: query.data ?? [],
    fetchNotifications,
    refreshNotifications,
    markAsRead: markAsReadMutation.mutate,
    markAllAsRead: markAllAsReadMutation.mutate,
    deleteNotification: deleteMutation.mutate,
    clearNotifications: clearMutation.mutate,
    isMutating:
      markAsReadMutation.isPending ||
      markAllAsReadMutation.isPending ||
      deleteMutation.isPending ||
      clearMutation.isPending,
  };
};
