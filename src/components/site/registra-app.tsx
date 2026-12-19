"use client";

import { useEffect } from "react";
import { registraSw } from "@/lib/app-telefono";

/**
 * 19/12/2026 (punto 6): registra public/sw.js dopo il caricamento, così non rallenta la prima pittura.
 * Non nei browser automatici (le prove intercettano le chiamate e il service worker le scavalcherebbe), salvo la prova
 * che lo chiede apposta (localStorage «cp-sw-prova»). Non in sviluppo: i file cambiano a ogni salvataggio.
 */
export function RegistraApp() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    let prova = false;
    try {
      prova = localStorage.getItem("cp-sw-prova") === "1";
    } catch {
      prova = false;
    }
    if (navigator.webdriver && !prova) return;
    const go = () => void registraSw();
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);
  return null;
}
