import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import type { Language } from "@shared/schema";
import { CameraViewfinder } from "./CameraViewfinder";
import type { FlowCopy } from "../lib/copy";

interface DocumentCaptureProps {
  language: Language;
  copy: FlowCopy;
  onSelect: (file: File) => void;
  disabled?: boolean;
  initialAction?: "camera" | "gallery" | null;
  onConsumedAction?: () => void;
}

export function DocumentCapture({
  language,
  copy,
  onSelect,
  disabled,
  initialAction = null,
  onConsumedAction,
}: DocumentCaptureProps) {
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  useEffect(() => {
    if (!initialAction || disabled) return;
    if (initialAction === "camera") {
      setCameraOpen(true);
    }
    onConsumedAction?.();
  }, [initialAction, disabled, onConsumedAction]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) onSelect(file);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const file = event.dataTransfer.files?.[0];
    if (file) onSelect(file);
  };

  const handleTakePhotoClick = () => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.mediaDevices?.getUserMedia === "function"
    ) {
      setCameraOpen(true);
    } else {
      cameraRef.current?.click();
    }
  };

  return (
    <>
      <div
        className={`capture-dropzone ${dragging ? "is-dragging" : ""}`}
        aria-label={copy.uploadTitle}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className="capture-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M8 9h8M8 13h8M8 17h4" />
          </svg>
        </div>

        <h2>{copy.uploadTitle}</h2>
        <p className="capture-hint">{copy.uploadHint}</p>

        <div className="capture-actions">
          <button
            type="button"
            className="btn-primary"
            disabled={disabled}
            onClick={handleTakePhotoClick}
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
          hidden
          style={{ display: "none" }}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          onChange={handleChange}
          tabIndex={-1}
          aria-hidden="true"
        />
        <input
          ref={galleryRef}
          hidden
          style={{ display: "none" }}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>

      {cameraOpen && (
        <CameraViewfinder
          language={language}
          onClose={() => setCameraOpen(false)}
          onFallbackNative={() => cameraRef.current?.click()}
          onCapture={(file) => {
            setCameraOpen(false);
            onSelect(file);
          }}
        />
      )}
    </>
  );
}
