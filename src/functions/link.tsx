import type { ComponentPropsWithoutRef } from "react";

export const ExternalLink = ({ children, ...props }: ComponentPropsWithoutRef<"a">) => (
  <a {...props} rel="noreferrer noopener" target="_blank">
    {children}
  </a>
);
