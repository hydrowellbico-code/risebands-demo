import NextLink from "next/link";
import type { ComponentProps } from "react";
import { withoutBase } from "./base";

/** next/link that tolerates hrefs already prefixed with the basePath (see lib/base.ts). */
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink href={typeof href === "string" ? withoutBase(href) : href} {...props} />;
}
