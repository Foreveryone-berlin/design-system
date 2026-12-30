# Photo lightbox

Use one [popup](popup.md) per gallery. Place the dialog outside the scrolling
track. Each slide or standalone photo has its own button.

```html
<button type="button" class="fe-lightbox-trigger" aria-haspopup="dialog" aria-label="Enlarge pottery photo">
  <img src="preview.jpg" alt="Hands shaping a clay pot">
</button>
<dialog class="fe-popup fe-lightbox" aria-modal="true" aria-label="Workshop photos" style="--photo-ratio: 0.666667">
  <div class="fe-popup__content">
    <button type="button" class="fe-icon-btn fe-lightbox__close" aria-label="Close">×</button>
    <div class="fe-lightbox__frame">
      <img class="fe-lightbox__photo" src="pottery.jpg" width="2400" height="3600"
        style="--image-ratio: 0.666667" alt="Hands shaping a clay pot">
    </div>
    <div class="fe-lightbox__bar"><p class="fe-lightbox__caption">Shaping clay on the wheel.</p></div>
  </div>
</dialog>
```

| State | Behaviour |
|---|---|
| Closed | Show the preview. Hover adds a shadow. Keyboard focus outlines the photo. |
| Open | Enter, Space or a tap opens the selected photo with `showModal()`. Focus Close. Fit the full image without cropping. Cap the frame at the container maximum. Optional captions sit below photos, never above as titles. |
| Multiple photos | Use Previous, a `role="status"` position and Next. The status also names the current photo (caption, else alt text) in visually hidden text. Left and Right wrap. Set `--photo-ratio` to the current photo’s ratio and update it on each move, so the frame fits every photo; set `--frame-ratio` too only for a fixed frame. A script may set `--lightbox-chrome` to the measured caption bar height plus the content padding and gap, so a wrapping caption cannot letterbox the photo. Keep the current image visible until the next one decodes. Crossfade unless reduced motion is enabled. |
| Single photo | Omit navigation and position. |
| Load failure | Keep the current photo if available. Announce the failed photo and let the reader retry, navigate or close. |
| Dismissed | Close, a backdrop click or Escape returns focus to the preview of the photo last shown. The outline shows only when the reader opened the photo with the keyboard; otherwise add `.is-quiet` to the button until its next key press or blur. |

[Working example](../../prototype/app/_components/LightboxDemo.tsx)
