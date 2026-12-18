import { useEffect, useState } from "react";
import type { AppView } from "./flow-types";

export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export interface LaunchParams {
  view: AppView | null;
  action: "camera" | "gallery" | null;
  shareToken: string | null;
}

export function isStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)")?.matches === true ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function isIosBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent) && !isStandaloneMode();
}

export function readLaunchParams(): LaunchParams {
  if (typeof window === "undefined") {
    return { view: null, action: null, shareToken: null };
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const rawView = params.get("view");
    const rawAction = params.get("action");
    const shareToken = params.get("share");
    const view: AppView | null =
      rawView === "try" ? "try" : rawView === "home" ? "home" : null;
    const action =
      rawAction === "camera" || rawAction === "gallery" ? rawAction : null;
    return { view, action, shareToken };
  } catch {
    return { view: null, action: null, shareToken: null };
  }
}

export async function claimSharedFile(token: string): Promise<File | null> {
  if (
    typeof navigator === "undefined" ||
    !("serviceWorker" in navigator) ||
    !token
  ) {
    return null;
  }
  try {
    const reg = await navigator.serviceWorker.ready;
    const worker = reg.active ?? navigator.serviceWorker.controller;
    if (!worker) return null;

    return await new Promise<File | null>((resolve) => {
      const channel = new MessageChannel();
      const timeout = window.setTimeout(() => resolve(null), 2000);
      channel.port1.onmessage = (event) => {
        window.clearTimeout(timeout);
        const file = event.data?.file;
        resolve(file instanceof File ? file : null);
      };
      worker.postMessage({ type: "CLAIM_SHARED_FILE", token }, [channel.port2]);
    });
  } catch {
    return null;
  }
}

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState<boolean>(() => isStandaloneMode());

  useEffect(() => {
    function onBeforeInstall(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    }

    function onInstalled() {
      setInstalled(true);
      setDeferredPrompt(null);
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function promptInstall(): Promise<boolean> {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    if (outcome === "accepted") {
      setInstalled(true);
      return true;
    }
    return false;
  }

  return {
    canInstall: deferredPrompt !== null && !installed,
    isInstalled: installed,
    isIos: !installed && isIosBrowser(),
    promptInstall,
  };
}
