import { cn } from "@/lib/utils";

interface AdSlotProps {
  slotId: string;
  format?: "banner" | "rectangle";
  className?: string;
}

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

/**
 * CLS-safe ad container that reserves fixed vertical height to prevent layout shifts
 * when NEXT_PUBLIC_ADSENSE_CLIENT is configured.
 */
export function AdSlot({
  slotId,
  format = "banner",
  className,
}: AdSlotProps) {
  if (!ADSENSE_CLIENT) {
    return null;
  }

  return (
    <div
      aria-label="Sponsored placement"
      className={cn(
        "flex w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-surface/60",
        format === "rectangle" ? "min-h-[250px]" : "min-h-[110px]",
        className
      )}
    >
      <ins
        className="adsbygoogle block w-full text-center"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
