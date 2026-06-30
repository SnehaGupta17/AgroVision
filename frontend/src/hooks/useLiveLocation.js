import { useEffect, useState } from "react";

import { reverseGeocodeLocation } from "../services/locationService";

const FALLBACK_STATE = {
  district: "",
  state: "",
  label: "Detecting location...",
  status: "loading"
};

const formatCoordinates = (latitude, longitude) =>
  `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;

export const useLiveLocation = () => {
  const [location, setLocation] = useState(FALLBACK_STATE);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({
        district: "",
        state: "",
        label: "Location unavailable",
        status: "error"
      });

      return undefined;
    }

    let isMounted = true;

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const data = await reverseGeocodeLocation({
            latitude: coords.latitude,
            longitude: coords.longitude
          });

          if (!isMounted) {
            return;
          }

          const district =
            data.city ||
            data.locality ||
            data.localityInfo?.administrative?.[2]?.name ||
            "";

          const state =
            data.principalSubdivision ||
            data.localityInfo?.administrative?.[1]?.name ||
            "";

          const label =
            district && state
              ? `${district}, ${state}`
              : formatCoordinates(coords.latitude, coords.longitude);

          setLocation({
            district,
            state,
            label,
            status: "success"
          });
        } catch {
          if (!isMounted) {
            return;
          }

          setLocation({
            district: "",
            state: "",
            label: formatCoordinates(coords.latitude, coords.longitude),
            status: "success"
          });
        }
      },
      () => {
        if (!isMounted) {
          return;
        }

        setLocation({
          district: "",
          state: "",
          label: "Location unavailable",
          status: "error"
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000
      }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  return location;
};
