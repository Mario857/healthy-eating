"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout } from "lucide-react";
import type { NavItem } from "@/lib/constants/navigation";
import {
  PRIMARY_NAV,
  SECONDARY_NAV,
} from "@/lib/constants/navigation";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants/app";
import { isNavActive } from "@/lib/helpers/navigation";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

interface NavRowProps {
  item: NavItem;
  isActive: boolean;
}

function NavRow({ item, isActive }: NavRowProps) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={mergeClassNames(
        "flex items-center gap-3 px-3 py-2.5",
        "text-sm font-medium",
        "rounded-lg transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary",
        isActive
          ? "bg-accent-soft text-accent-pressed"
          : "text-text-secondary hover:bg-bg-hover hover:text-text-primary",
      )}
    >
      <Icon size={19} aria-hidden />
      {item.label}
    </Link>
  );
}

/**
 * The desktop sidebar: brand, primary navigation, and secondary (profile)
 * navigation pinned to the bottom. Hidden below the large breakpoint.
 */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className={mergeClassNames(
        "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col",
        "border-r border-border-subtle bg-bg-primary",
      )}
    >
      <Link
        href="/"
        className="flex items-center gap-3 px-6 py-5 focus-visible:outline-none"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-primary text-accent-contrast">
          <Sprout size={20} aria-hidden />
        </span>
        <span className="flex flex-col">
          <span className="text-base font-semibold text-text-primary">
            {APP_NAME}
          </span>
          <span className="text-xs text-text-muted">{APP_TAGLINE}</span>
        </span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {PRIMARY_NAV.map((item) => (
          <NavRow
            key={item.href}
            item={item}
            isActive={isNavActive(pathname, item.href)}
          />
        ))}
      </nav>

      <div className="border-t border-border-subtle px-3 py-4">
        {SECONDARY_NAV.map((item) => (
          <NavRow
            key={item.href}
            item={item}
            isActive={isNavActive(pathname, item.href)}
          />
        ))}
      </div>
    </aside>
  );
}
