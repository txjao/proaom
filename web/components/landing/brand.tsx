import Image from "next/image";

import { cn } from "@/lib/utils";

type BrandProps = {
  compact?: boolean;
  className?: string;
};

export function Brand({ compact = false, className }: BrandProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/talaria-brand-mark.svg"
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        className="size-9 shrink-0 drop-shadow-[0_0_12px_rgba(212,175,55,0.12)]"
      />
      <span className="flex flex-col">
        <span className="font-heading text-base leading-none font-semibold tracking-[0.16em] text-foreground">
          TALARIA
        </span>
        {!compact && (
          <span className="mt-1.5 font-mono text-[0.52rem] leading-none uppercase tracking-[0.22em] text-muted-foreground">
            Competitive dispatch
          </span>
        )}
      </span>
    </span>
  );
}
