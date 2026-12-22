"use client";

import { QuoteProvider } from "@/context/QuoteContext";

export default function Providers({ children }) {
  return <QuoteProvider>{children}</QuoteProvider>;
}