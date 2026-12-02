import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";
import { CARD_CLASS } from "@/shared/lib/card-class";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn(CARD_CLASS, className)} {...props} />;
}
