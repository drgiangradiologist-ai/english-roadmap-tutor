import type { AnchorHTMLAttributes } from "react";

/** Stand-in for next/link in the single-file build: "/grammar" becomes "#/grammar". */
export default function Link({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={href.startsWith("/") ? `#${href}` : href} {...rest} />;
}
