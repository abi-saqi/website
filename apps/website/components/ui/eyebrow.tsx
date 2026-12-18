import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

export function Eyebrow({
  children,
  className,
  icon,
}: {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <Badge className={className}>
      {icon}
      {children}
    </Badge>
  );
}
