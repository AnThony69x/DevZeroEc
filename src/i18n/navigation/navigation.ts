import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

// Usar siempre estos en lugar de los de next/link y next/navigation.
export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
