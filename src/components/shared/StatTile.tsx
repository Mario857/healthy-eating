import type { LucideIcon } from "lucide-react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { ACCENT_STYLES, type AccentKey } from "@/lib/constants/theme";
import type { WithClassnames } from "@/types/common";

export interface StatTileProps extends WithClassnames {
  icon: LucideIcon;
  /** What the stat measures, e.g. "Recipes". */
  title: string;
  /** The headline value. */
  value: string;
  /** Optional supporting detail under the value. */
  sublabel?: string;
  accent?: AccentKey;
}

/**
 * A compact metric tile: an accented icon chip beside a value and label.
 * Used across the dashboard and feature summaries.
 */
export function StatTile({
  icon: Icon,
  title,
  value,
  sublabel,
  accent = "calories",
  className,
}: StatTileProps) {
  const accentStyle = ACCENT_STYLES[accent];
  const sublabelNode = sublabel ? (
    <p className="text-xs text-text-muted">{sublabel}</p>
  ) : null;

  return (
    <div
      className={mergeClassNames(
        "flex items-center gap-3 rounded-xl bg-bg-elevated border border-border-subtle p-4",
        className,
      )}
    >
      <span
        className={mergeClassNames(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
          accentStyle.bgSoft,
          accentStyle.text,
        )}
      >
        <Icon size={18} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-text-muted">{title}</p>
        <p className="text-lg font-semibold leading-tight text-text-primary">
          {value}
        </p>
        {sublabelNode}
      </div>
    </div>
  );
}
