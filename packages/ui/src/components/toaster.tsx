"use client";
import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: "!rounded-lg !border !border-border-base !bg-surface-layer-02 !px-3.5 !py-3 !text-body !text-content-base !shadow-overlay",
          description: "!text-body-sm !text-content-muted",
          actionButton: "!h-6 !rounded-md !bg-surface-layer-04 !px-2 !text-caption !text-content-base",
        },
      }}
    />
  );
}
