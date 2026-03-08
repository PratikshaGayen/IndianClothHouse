import { useState } from "react";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  showText?: boolean;
};

export function BrandLogo({
  className,
  imageClassName,
  textClassName,
  showText = true,
}: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {!imageFailed ? (
        <img
          src="/brand-logo.png"
          alt="Indian Cloth House logo"
          className={cn("h-10 w-auto object-contain", imageClassName)}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-semibold text-sm">
          ICH
        </div>
      )}

      {showText && (
        <span className={cn("font-display font-bold", textClassName)}>
          Indian Cloth House
        </span>
      )}
    </div>
  );
}
