"use client";

import { photos } from "@/content/slideshow-photos";
import ContentSlider from "./ContentSlider";
import Lightbox from "./Lightbox";

export default function LightboxDemo({ slideshow = false }: { slideshow?: boolean }) {
  return (
    <Lightbox photos={slideshow ? photos : photos.filter(photo => photo.image === "/images/us-wellbeing.jpg")}
      label={slideshow ? "Workshop and event photos" : "Group yoga class"}>
      {slides => slideshow ? (
        <ContentSlider items={slides} label="Workshop photos" itemLabel="Slide" />
      ) : (
        <div style={{ maxWidth: "min(65%, var(--container-max-width) / 3)" }}>{slides[0].content}</div>
      )}
    </Lightbox>
  );
}
