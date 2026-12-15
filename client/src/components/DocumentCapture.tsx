import { useRef, type ChangeEvent } from "react";
import type { FlowCopy } from "../lib/copy";
import { PrivacyNotice } from "./PrivacyNotice";

interface DocumentCaptureProps {
  copy: FlowCopy;
  onSelect: (file: File) => void;
  disabled?: boolean;
}

export function DocumentCapture({ copy, onSelect, disabled }: DocumentCaptureProps) {
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) onSelect(file);
  };

  return (
    <section className="capture" aria-label={copy.uploadTitle}>
      <PrivacyNotice strong={copy.privacyStrong} body={copy.privacyBody} />
      <h2>{copy.uploadTitle}</h2>
      <p className="capture-hint">{copy.uploadHint}</p>
      <div className="capture-actions">
        <button
          type="button"
          className="btn-primary"
          disabled={disabled}
          onClick={() => cameraRef.current?.click()}
        >
          {copy.takePhoto}
        </button>
        <button
          type="button"
          className="btn-secondary"
          disabled={disabled}
          onClick={() => galleryRef.current?.click()}
        >
          {copy.chooseGallery}
        </button>
      </div>
      <input
        ref={cameraRef}
        className="visually-hidden"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        onChange={handleChange}
        tabIndex={-1}
        aria-hidden="true"
      />
      <input
        ref={galleryRef}
        className="visually-hidden"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleChange}
        tabIndex={-1}
        aria-hidden="true"
      />
    </section>
  );
}
