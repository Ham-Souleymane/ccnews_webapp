import loginArt from "@/assets/login-art.webp";
import storiesArt from "@/assets/stories-art.webp";
import communityArt from "@/assets/community-art.webp";
import locationArt from "@/assets/location-art.webp";

export const FLOW_ART = [loginArt, storiesArt, communityArt, locationArt];

const kept: HTMLImageElement[] = [];

/** Downloads and decodes every illustration so later screens show them instantly. */
export function preloadFlowArt(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  return Promise.all(
    FLOW_ART.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = "async";
          img.src = src;
          kept.push(img);
          const done = () => resolve();
          if (img.decode) img.decode().then(done, done);
          else {
            img.onload = done;
            img.onerror = done;
          }
        }),
    ),
  ).then(() => undefined);
}
