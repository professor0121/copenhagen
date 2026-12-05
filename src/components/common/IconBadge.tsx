import {
  Accessibility,
  Code2,
  Compass,
  Cpu,
  Database,
  Gauge,
  Layers,
  Palette,
  PenTool,
  Search,
  ShieldCheck,
  Smartphone,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type IconName =
  | "layers"
  | "search"
  | "zap"
  | "database"
  | "code"
  | "smartphone"
  | "workflow"
  | "pen-tool"
  | "palette"
  | "gauge"
  | "shield"
  | "cpu"
  | "accessibility"
  | "compass";

const ICON_MAP: Record<IconName, LucideIcon> = {
  layers: Layers,
  search: Search,
  zap: Zap,
  database: Database,
  code: Code2,
  smartphone: Smartphone,
  workflow: Workflow,
  "pen-tool": PenTool,
  palette: Palette,
  gauge: Gauge,
  shield: ShieldCheck,
  cpu: Cpu,
  accessibility: Accessibility,
  compass: Compass,
};

interface IconBadgeProps {
  name: IconName;
  className?: string;
}

export function IconBadge({ name, className }: IconBadgeProps) {
  const Icon = ICON_MAP[name];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/70 text-secondary transition-colors group-hover:border-secondary/50 group-hover:bg-background group-hover:text-foreground",
        className
      )}
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}
