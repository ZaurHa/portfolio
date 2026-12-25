import NextLink from "next/link";
import type { ComponentProps } from "react";

const STARTSEITE = /^\/(de|en|ru)\/?([?#].*)?$/;

/**
 * Link für alle Unterseiten. Die Startseiten /de, /en und /ru baut buehnen/bauen.mjs, sie sind keine Next-Seiten mehr
 * und müssen ganz normal geladen werden. Alles andere wechselt wie gewohnt ohne Neuladen.
 */
export default function Link({ href, prefetch, replace, scroll, ...rest }: Omit<ComponentProps<typeof NextLink>, "href" | "as" | "passHref" | "legacyBehavior" | "shallow" | "locale"> & { href: string }) {
  if (STARTSEITE.test(href)) return <a href={href} {...rest} />;
  return <NextLink href={href} prefetch={prefetch} replace={replace} scroll={scroll} {...rest} />;
}
