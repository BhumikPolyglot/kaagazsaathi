import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "@shared/schema";

interface CameraViewfinderProps {
  language: Language;
  onCapture: (file: File) => void;
  onFallbackNative: () => void;
  onClose: () => void;
}

const LABELS = {
  hi: {
    title: "दस्तावेज़ की फ़ोटो लें",
    hint: "कागज़ को फ़्रेम के अंदर सीधा और साफ़ रोशनी में रखें",
    capture: "फ़ोटो खींचें",
    retake: "फिर से लें",
    usePhoto: "यह फ़ोटो समझें →",
    nativeCamera: "फ़ोन कैमरा खोलें",
    close: "बंद करें",
    starting: "कैमरा चालू हो रहा है…",
    denied: "कैमरा अनुमति नहीं मिली या उपलब्ध नहीं है। आप नीचे फ़ोन कैमरा खोल सकते हैं।",
  },
  en: {
    title: "Capture document photo",
    hint: "Align the paper straight inside the frame under bright light",
    capture: "Take photo",
    retake: "Retake",
    usePhoto: "Explain photo →",
    nativeCamera: "Open phone camera",
    close: "Close",
    starting: "Starting camera…",
    denied: "Camera permission was denied or is unavailable. Use your phone camera instead.",
  },
} as const;

export function CameraViewfinder({
  language,
  onCapture,
  onFallbackNative,
  onClose,
}: CameraViewfinderProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<"starting" | "ready" | "error">("starting");
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const capturedBlobRef = useRef<Blob | null>(null);
  const t = LABELS[language];

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
  }, []);

  const startStream = useCallback(async () => {
    stopStream();
    setStatus("starting");
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [stopStream]);

  useEffect(() => {
    void startStream();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      stopStream();
    };
  }, [startStream, stopStream, onClose]);

  useEffect(() => {
    return () => {
      if (capturedUrl) URL.revokeObjectURL(capturedUrl);
    };
  }, [capturedUrl]);

  function handleSnap() {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        capturedBlobRef.current = blob;
        if (capturedUrl) URL.revokeObjectURL(capturedUrl);
        setCapturedUrl(URL.createObjectURL(blob));
        stopStream();
      },
      "image/jpeg",
      0.92,
    );
  }

  function handleRetake() {
    capturedBlobRef.current = null;
    if (capturedUrl) {
      URL.revokeObjectURL(capturedUrl);
      setCapturedUrl(null);
    }
    void startStream();
  }

  function handleConfirm() {
    const blob = capturedBlobRef.current;
    if (!blob) return;
    const file = new File([blob], `document-${Date.now()}.jpg`, {
      type: "image/jpeg",
    });
    stopStream();
    onCapture(file);
  }

  return (
    <div
      className="camera-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      <div className="camera-modal">
        <div className="camera-head">
          <h2>{t.title}</h2>
          <button
            type="button"
            className="camera-close-btn"
            aria-label={t.close}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="camera-stage">
          {capturedUrl ? (
            <img src={capturedUrl} alt="" className="camera-preview-img" />
          ) : (
            <>
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className="camera-video"
              />
              {status === "ready" && (
                <div className="camera-frame-guide" aria-hidden="true" />
              )}
              {status === "starting" && (
                <div className="camera-status-overlay">{t.starting}</div>
              )}
              {status === "error" && (
                <div className="camera-status-overlay camera-error-state">
                  <p>{t.denied}</p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      stopStream();
                      onClose();
                      onFallbackNative();
                    }}
                  >
                    {t.nativeCamera}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <p className="camera-hint">{t.hint}</p>

        <div className="camera-controls">
          {capturedUrl ? (
            <>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleRetake}
              >
                {t.retake}
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={handleConfirm}
              >
                {t.usePhoto}
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn-secondary" onClick={onClose}>
                {t.close}
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={status !== "ready"}
                onClick={handleSnap}
              >
                {t.capture}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
