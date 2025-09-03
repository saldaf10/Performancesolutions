"use client";
import { useEffect } from "react";

export default function ScrollToHash() {
  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const search = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : undefined;
    const to = search?.get("to");
    const id = (hash?.replace("#", "") || to || "").trim();
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  }, []);
  return null;
}


