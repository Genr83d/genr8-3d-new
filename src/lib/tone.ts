/** Pages that open on a light background, where the clear header needs dark text. */
const lightPages = ['/products', '/gallery', '/about', '/contact', '/search']

export function opensLight(pathname: string): boolean {
  return lightPages.some((page) => pathname === page || pathname.startsWith(`${page}/`))
}
