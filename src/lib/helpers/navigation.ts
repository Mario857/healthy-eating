const ROOT_PATH = "/";

/**
 * Decide whether a nav destination is the active route. The root is matched
 * exactly; all other routes match their own path and any nested sub-routes.
 * @param pathname - The current pathname.
 * @param href - The nav item's href.
 */
export function isNavActive(pathname: string, href: string): boolean {
  if (href === ROOT_PATH) return pathname === ROOT_PATH;
  return pathname === href || pathname.startsWith(`${href}/`);
}
