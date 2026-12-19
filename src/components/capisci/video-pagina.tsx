"use client";
import { useSyncExternalStore } from "react";
import { VideoComeFunziona } from "./video-come-funziona";

const noop = () => () => {};

export function VideoPagina({ ctaHref, ctaLabel }: { ctaHref: string; ctaLabel: string }) {
  const registra = useSyncExternalStore(noop, () => new URLSearchParams(window.location.search).has("registra"), () => false);
  if (registra) {
    return (
      <div className="vc-rec-page">
        <VideoComeFunziona key="rec" ctaHref={ctaHref} ctaLabel={ctaLabel} autoplay registrazione />
      </div>
    );
  }
  return (
    <div className="vc-page">
      <VideoComeFunziona ctaHref={ctaHref} ctaLabel={ctaLabel} />
    </div>
  );
}
