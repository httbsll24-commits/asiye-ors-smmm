export type NavigationHref = `/${string}` | `#${string}`;

export type NavigationLink = Readonly<{
  href: NavigationHref;
  label: string;
}>;

type NavigationDestination = Readonly<{
  id: string;
  label: string;
  futureHref: `/${string}`;
  /** Phase in which the future page may be implemented after user approval. */
  phase: 2 | 3 | 4 | 5;
}>;

export type NavigationEntry = NavigationDestination &
  (
    | Readonly<{ enabled: true; currentHref: NavigationHref }>
    | Readonly<{ enabled: false; currentHref: null }>
  );

/**
 * Only enabled/current destinations are rendered. A futureHref records the
 * planned route; it does not enable that page or authorize a new project phase.
 */
export const navigationItems = [
  {
    id: "home",
    label: "Ana Sayfa",
    enabled: true,
    currentHref: "/",
    futureHref: "/",
    phase: 2,
  },
  {
    id: "about",
    label: "Kurumsal",
    enabled: true,
    currentHref: "/hakkimizda",
    futureHref: "/hakkimizda",
    phase: 3,
  },
  {
    id: "services",
    label: "Hizmetler",
    enabled: true,
    currentHref: "/hizmetler",
    futureHref: "/hizmetler",
    phase: 3,
  },
  {
    id: "whyUs",
    label: "Neden Biz",
    enabled: true,
    currentHref: "/neden-biz",
    futureHref: "/neden-biz",
    phase: 2,
  },
  {
    id: "knowledge",
    label: "Bilgi Merkezi",
    enabled: true,
    currentHref: "/bilgi-merkezi",
    futureHref: "/bilgi-merkezi",
    phase: 4,
  },
  {
    id: "announcements",
    label: "Duyurular",
    enabled: true,
    currentHref: "/duyurular",
    futureHref: "/duyurular",
    phase: 4,
  },
  {
    id: "taxCalendar",
    label: "Vergi Takvimi",
    enabled: true,
    currentHref: "/vergi-takvimi",
    futureHref: "/vergi-takvimi",
    phase: 3,
  },
  {
    id: "contact",
    label: "İletişim",
    enabled: true,
    currentHref: "/iletisim",
    futureHref: "/iletisim",
    phase: 5,
  },
] as const satisfies readonly NavigationEntry[];

export const enabledNavigationItems: readonly NavigationLink[] =
  navigationItems.flatMap((item): NavigationLink[] =>
    item.enabled ? [{ href: item.currentHref, label: item.label }] : [],
  );

/** Homepage sections remain reachable when navigation appears on inner pages. */
export function resolveNavigationHref(
  href: NavigationHref,
  pagePath = "/",
): NavigationHref {
  const pathname = pagePath.split(/[?#]/, 1)[0] || "/";
  return href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
}

export function getNavigationItems(pagePath = "/"): readonly NavigationLink[] {
  return enabledNavigationItems.map((item) => ({
    ...item,
    href: resolveNavigationHref(item.href, pagePath),
  }));
}

export const footerNavigationItems: readonly NavigationLink[] = [
  ...enabledNavigationItems.filter(
    (item) => item.href !== "/hizmetler" && item.href !== "/iletisim",
  ),
];

export const footerApproachItems: readonly NavigationLink[] = [
  { href: "/hizmetler", label: "Hizmet yaklaşımı" },
  { href: "/neden-biz#surec", label: "İlk görüşme süreci" },
  { href: "/hakkimizda", label: "Mesleki kimlik" },
  { href: "/sikca-sorulan-sorular", label: "Sıkça sorulan sorular" },
  { href: "/iletisim", label: "Doğrudan iletişim" },
];
