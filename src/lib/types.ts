import type { ReactNode, SVGProps } from "react";

export type SvgIconProps = SVGProps<SVGSVGElement> & {
  children?: ReactNode;
};

export type IconComponent = (props: SVGProps<SVGSVGElement>) => ReactNode;
