export type DeploymentEnvironment = Readonly<{
  VERCEL_ENV?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
}>;

function normalizeHttpsOrigin(value: string | undefined): string | null {
  const input = value?.trim();

  // Accept an origin, optionally with its root slash; URL parsing alone would
  // silently normalize paths such as /.. or discard empty query/hash markers.
  if (!input || !/^https:\/\/[^/?#\\@\s]+\/?$/i.test(input)) return null;

  try {
    const url = new URL(input);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      !url.hostname.includes(".") ||
      url.hostname.endsWith(".") ||
      url.hostname.endsWith(".localhost")
    ) return null;

    return url.origin;
  } catch {
    return null;
  }
}

function normalizeProductionHost(value: string | undefined): string | null {
  const host = value?.trim();
  if (!host || host.includes("://")) return null;
  return normalizeHttpsOrigin(`https://${host}`);
}

export function getDeploymentMetadata(
  environment: DeploymentEnvironment,
  fallbackSiteUrl: string,
) {
  const origin =
    normalizeHttpsOrigin(environment.NEXT_PUBLIC_SITE_URL) ??
    normalizeProductionHost(environment.VERCEL_PROJECT_PRODUCTION_URL) ??
    normalizeHttpsOrigin(fallbackSiteUrl);

  if (!origin) throw new Error("The deployment site URL must be a valid HTTPS origin.");

  const isProduction = environment.VERCEL_ENV === "production";
  return {
    metadataBase: new URL(origin),
    robots: { index: isProduction, follow: isProduction },
  };
}
