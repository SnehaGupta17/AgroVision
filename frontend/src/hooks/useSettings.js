import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getSettings, updateSettings } from "../services/settingsService";

export const SETTINGS_QUERY_KEY = ["settings"];

export const useSettings = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: SETTINGS_QUERY_KEY,
    queryFn: getSettings
  });

  const mutation = useMutation({
    mutationFn: updateSettings,
    onSuccess: (data) => {
      queryClient.setQueryData(SETTINGS_QUERY_KEY, data);
      queryClient.invalidateQueries({ queryKey: SETTINGS_QUERY_KEY });
    }
  });

  return {
    ...query,
    settings: query.data,
    saveSettings: mutation.mutateAsync,
    isSaving: mutation.isPending
  };
};
