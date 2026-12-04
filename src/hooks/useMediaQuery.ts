import { useEffect, useState } from "react";

type UseMediaQueryOptions = {
  defaultValue?: boolean;
};

export function useMediaQuery(
  query: string,
  { defaultValue = false }: UseMediaQueryOptions = {}
): boolean {
  const [matches, setMatches] = useState<boolean>(defaultValue);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const updateMatch = () => {
      setMatches(mediaQueryList.matches);
    };

    updateMatch();

    if (mediaQueryList.addEventListener === undefined) {
      mediaQueryList.addListener(updateMatch);
    } else {
      mediaQueryList.addEventListener("change", updateMatch);
    }

    return () => {
      if (mediaQueryList.removeEventListener === undefined) {
        mediaQueryList.removeListener(updateMatch);
      } else {
        mediaQueryList.removeEventListener("change", updateMatch);
      }
    };
  }, [query]);

  return matches;
}
