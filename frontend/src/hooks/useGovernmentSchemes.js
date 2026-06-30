import { useMutation, useQuery } from "@tanstack/react-query";

import {
  checkGovernmentSchemeEligibility,
  fetchGovernmentSchemeById,
  fetchGovernmentSchemes,
  fetchRecommendedGovernmentSchemes
} from "../services/governmentSchemesService";

export const governmentSchemeKeys = {
  all: ["government-schemes"],
  lists: () => [...governmentSchemeKeys.all, "list"],
  recommended: () => [...governmentSchemeKeys.all, "recommended"],
  detail: (schemeId) => [...governmentSchemeKeys.all, "detail", schemeId]
};

export const useGovernmentSchemes = () =>
  useQuery({
    queryKey: governmentSchemeKeys.lists(),
    queryFn: fetchGovernmentSchemes
  });

export const useRecommendedGovernmentSchemes = () =>
  useQuery({
    queryKey: governmentSchemeKeys.recommended(),
    queryFn: fetchRecommendedGovernmentSchemes
  });

export const useGovernmentScheme = (schemeId) =>
  useQuery({
    queryKey: governmentSchemeKeys.detail(schemeId),
    queryFn: () => fetchGovernmentSchemeById(schemeId),
    enabled: Boolean(schemeId)
  });

export const useGovernmentSchemeEligibilityCheck = () =>
  useMutation({
    mutationFn: checkGovernmentSchemeEligibility
  });
