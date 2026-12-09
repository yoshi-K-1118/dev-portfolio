"use client";

import type { ReactNode } from "react";
import { track } from "@vercel/analytics";

const APP_STORE_URL = "https://apps.apple.com/jp/app/kokyakumi/id6818886902";

export function StoreLink({ placement, className, children }: {
  placement: "header" | "hero" | "pricing";
  className: string;
  children: ReactNode;
}) {
  return (
    <a href={APP_STORE_URL} className={className} target="_blank" rel="noopener noreferrer"
      onClick={() => {
        if (window.location.hostname === "ykdigitalworks.com") {
          track("app_store_click", { app: "kokyakumi", placement });
        }
      }}>
      {children}
    </a>
  );
}
