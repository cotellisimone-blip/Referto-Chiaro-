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
      {/* 19/12/2026 (accessibilità): la pagina del solo video ha comunque il suo titolo, per chi usa il lettore di schermo. */}
      <h1 className="sr-only">Come funziona Capisci il referto, in un minuto</h1>
      <VideoComeFunziona ctaHref={ctaHref} ctaLabel={ctaLabel} />
    </div>
  );
}
