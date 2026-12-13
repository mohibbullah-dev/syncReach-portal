import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A <video> that is never cropped: it is shown whole (object-contain) and its box
 * follows the video's own aspect ratio, read from `loadedmetadata`.
 * Portrait → tall/narrow (max 75vh), landscape → wide (max 90vw / 1000px), square → square.
 * The ratio is reset whenever `src` changes or the component unmounts (e.g. modal closes).
 */
export const AdaptiveVideo = React.forwardRef<
  HTMLVideoElement,
  React.VideoHTMLAttributes<HTMLVideoElement>
>(({ className, style, src, onLoadedMetadata, ...props }, ref) => {
  const [ratio, setRatio] = React.useState<number | null>(null);

  React.useEffect(() => {
    setRatio(null);
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      onLoadedMetadata={(e) => {
        const { videoWidth, videoHeight } = e.currentTarget;
        if (videoWidth && videoHeight) setRatio(videoWidth / videoHeight);
        onLoadedMetadata?.(e);
      }}
      style={{ ...style, ...(ratio ? { aspectRatio: ratio } : null) }}
      className={cn(
        "h-auto max-h-[75vh] w-auto max-w-[min(90vw,1000px)] bg-black object-contain",
        className,
      )}
      {...props}
    />
  );
});
AdaptiveVideo.displayName = "AdaptiveVideo";
