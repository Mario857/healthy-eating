"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/constants/navigation";
import { MOBILE_NAV } from "@/lib/constants/navigation";
import { isNavActive } from "@/lib/helpers/navigation";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

interface MobileNavItemProps {
  item: NavItem;
  isActive: boolean;
}

function MobileNavItem({ item, isActive }: MobileNavItemProps) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={mergeClassNames(
        "flex flex-1 flex-col items-center justify-center gap-1 py-2",
        "text-xs font-medium transition-colors duration-150 ease-out",
        isActive ? "text-accent-primary" : "text-text-muted",
      )}
    >
      <Icon size={21} aria-hidden />
      {item.shortLabel}
    </Link>
  );
}

/**
 * The fixed bottom navigation bar shown on small screens, mirroring the most
 * used destinations from the sidebar.
 */
export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className={mergeClassNames(
        "fixed inset-x-0 bottom-0 z-30 lg:hidden",
        "flex items-stretch border-t border-border-subtle bg-bg-primary/95 backdrop-blur",
        "pb-[env(safe-area-inset-bottom)]",
      )}
    >
      {MOBILE_NAV.map((item) => (
        <MobileNavItem
          key={item.href}
          item={item}
          isActive={isNavActive(pathname, item.href)}
        />
      ))}
    </nav>
  );
}
