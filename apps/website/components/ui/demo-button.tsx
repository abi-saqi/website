"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/components/providers/lead-modal-provider";

/** Lets server components render a button that opens the demo / sales dialog. */
export function DemoButton({
  intent = "demo",
  ...props
}: Omit<ComponentProps<typeof Button>, "onClick" | "href" | "asChild"> & {
  intent?: "demo" | "sales";
}) {
  const { openDemo, openSales } = useLeadModal();
  return <Button {...props} onClick={intent === "demo" ? openDemo : openSales} />;
}
