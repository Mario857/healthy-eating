import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  GraduationCap,
  Home,
  Salad,
  ShoppingBasket,
  UserRound,
  UtensilsCrossed,
} from "lucide-react";

/** A primary navigation destination. */
export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Short label for the compact mobile bar. */
  shortLabel: string;
}

/** The app's primary navigation, shown in the sidebar and mobile bar. */
export const PRIMARY_NAV: NavItem[] = [
  { label: "Today", href: "/", icon: Home, shortLabel: "Today" },
  {
    label: "Recipes",
    href: "/recipes",
    icon: UtensilsCrossed,
    shortLabel: "Recipes",
  },
  { label: "Meal Designer", href: "/designer", icon: Salad, shortLabel: "Design" },
  {
    label: "Planner",
    href: "/planner",
    icon: CalendarDays,
    shortLabel: "Plan",
  },
  {
    label: "Cooking School",
    href: "/learn",
    icon: GraduationCap,
    shortLabel: "Learn",
  },
  {
    label: "Shopping List",
    href: "/shopping",
    icon: ShoppingBasket,
    shortLabel: "Shop",
  },
];

/** Destinations shown in the compact bottom bar on mobile (max five). */
export const MOBILE_NAV: NavItem[] = [
  PRIMARY_NAV[0],
  PRIMARY_NAV[1],
  PRIMARY_NAV[2],
  PRIMARY_NAV[3],
  PRIMARY_NAV[4],
];

/** Secondary navigation (profile/settings), shown apart from the main list. */
export const SECONDARY_NAV: NavItem[] = [
  { label: "Profile", href: "/profile", icon: UserRound, shortLabel: "You" },
];
