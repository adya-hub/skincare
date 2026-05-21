"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#171717",
            color: "#faf8f5",
            fontSize: "12px",
            letterSpacing: "0.05em",
            fontFamily: "sans-serif",
            borderRadius: "2px",
            border: "1px solid #262626",
          },
        }}
      />
    </SessionProvider>
  );
}
