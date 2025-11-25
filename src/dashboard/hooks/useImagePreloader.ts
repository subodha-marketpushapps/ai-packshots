import { useState, useEffect, useMemo } from "react";

type ImageSource = string;
type PreloadStatus = "idle" | "loading" | "success" | "error";

interface PreloadResult {
  loaded: boolean;
  status: PreloadStatus;
  error: Error | null;
}

/**
 * Hook to preload images before they're needed in the UI
 * @param imageSources Array of image URLs or import paths
 * @param options Optional configuration
 * @returns Object with loading status information
 */
export function useImagePreloader(
  imageSources: ImageSource[],
  options: {
    eager?: boolean; // Start loading immediately (default: true)
    timeout?: number; // Timeout in ms (default: 30000)
  } = {}
): PreloadResult {
  const [status, setStatus] = useState<PreloadStatus>("idle");
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { eager = true, timeout = 30000 } = options;

  // Memoize the image sources to prevent infinite loops
  const memoizedImageSources = useMemo(() => {
    return imageSources.filter(Boolean); // Filter out empty strings
  }, [JSON.stringify(imageSources)]);

  useEffect(() => {
    if (!memoizedImageSources.length || !eager) return;

    let isMounted = true;
    let loadedCount = 0;
    let errorCount = 0;
    const totalImages = memoizedImageSources.length;
    let timeoutId: number;

    setStatus("loading");
    setLoaded(false);
    setError(null);

    // Set timeout to avoid hanging forever
    if (timeout > 0) {
      timeoutId = window.setTimeout(() => {
        if (!isMounted) return;

        if (loadedCount < totalImages) {
          setError(new Error(`Timed out loading images after ${timeout}ms`));
          setStatus("error");
        }
      }, timeout);
    }

    const handleImageLoad = () => {
      if (!isMounted) return;
      loadedCount += 1;

      if (loadedCount + errorCount === totalImages) {
        setLoaded(true);
        setStatus("success");
        if (timeoutId) clearTimeout(timeoutId);
      }
    };

    const handleImageError = (imgSrc: string) => {
      if (!isMounted) return;
      errorCount += 1;
      console.warn("Error preloading image:", imgSrc);

      // Still mark as complete even if some images fail
      if (loadedCount + errorCount === totalImages) {
        setLoaded(true);
        setStatus(errorCount === totalImages ? "error" : "success");
        if (timeoutId) clearTimeout(timeoutId);
      }
    };

    memoizedImageSources.forEach((src) => {
      if (!src) {
        errorCount += 1;
        return;
      }

      const img = new Image();
      img.onload = handleImageLoad;
      img.onerror = () => handleImageError(src);
      img.src = src;
    });

    return () => {
      isMounted = false;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [memoizedImageSources, eager, timeout]);

  return { loaded, status, error };
}
