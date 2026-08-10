export const representativeRoutes = {
  web: ["/", "/about", "/contact", "/unknown"],
  careers: [
    "/careers",
    "/careers/jobs/frontend-engineer",
    "/careers-assets/careers-mark.svg",
    "/api/careers/health"
  ]
} as const;

export function isCareersRoute(pathname: string): boolean {
  return (
    pathname === "/careers" ||
    pathname.startsWith("/careers/") ||
    pathname.startsWith("/careers-assets/") ||
    pathname.startsWith("/api/careers/")
  );
}
