import type { ReactNode, SVGProps } from "react";
import { cn } from "./utils";

type SvgIconProps = SVGProps<SVGSVGElement> & {
  children?: ReactNode;
};

export function SvgIcon({ className, children, ...props }: SvgIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "sag-icon !size-5 group-data-[collapsible=icon]:!size-6",
        className
      )}
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
      {...props}
    >
      {children}
    </svg>
  );
}
