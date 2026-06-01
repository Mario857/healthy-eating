"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBasket, UserRound } from "lucide-react";
import {
  PRIMARY_NAV,
  SECONDARY_NAV,
} from "@/lib/constants/navigation";
import { APP_NAME } from "@/lib/constants/app";
import { isNavActive } from "@/lib/helpers/navigation";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

const ICON_LINK_CLASSES = mergeClassNames(
  "inline-flex h-10 w-10 items-center justify-center rounded-lg",
  "text-text-secondary transition-all duration-150 ease-out",
  "hover:bg-bg-hover hover:text-text-primary",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary",
);

function resolveTitle(pathname: string): string {
  const match = [...PRIMARY_NAV, ...SECONDARY_NAV].find((item) =>
    isNavActive(pathname, item.href),
  );
  return match?.label ?? APP_NAME;
}

/**
 * The top app bar: current section title on the left, quick links to the
 * shopping list and profile on the right. Sticky across all pages.
 */
export function Header() {
  const pathname = usePathname();
  const title = resolveTitle(pathname);

  return (
    <header
      className={mergeClassNames(
        "sticky top-0 z-20 flex h-16 items-center justify-between gap-4",
        "border-b border-border-subtle bg-bg-base/85 px-4 backdrop-blur lg:px-8",
      )}
    >
      <h1 className="truncate text-lg font-semibold text-text-primary">
        {title}
      </h1>
      <div className="flex items-center gap-1">
        <Link href="/shopping" aria-label="Shopping list" className={ICON_LINK_CLASSES}>
          <ShoppingBasket size={19} aria-hidden />
        </Link>
        <Link href="/profile" aria-label="Your profile" className={ICON_LINK_CLASSES}>
          <UserRound size={19} aria-hidden />
        </Link>
      </div>
    </header>
  );
}
