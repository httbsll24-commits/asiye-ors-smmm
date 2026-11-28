"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { Menu, X } from "lucide-react";
import type { NavigationLink } from "@/config/navigation";
import styles from "./layout.module.css";

export type NavigationItem = NavigationLink;

export type MobileNavigationProps = Readonly<{
  items: readonly NavigationItem[];
  pagePath?: string;
}>;

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);

  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function readLocation() {
  return `${window.location.pathname}${window.location.hash}`;
}

function subscribeToEnhancement() {
  return () => {};
}

function readClientEnhancement() {
  return true;
}

function readServerEnhancement() {
  return false;
}

function isBackdropInteraction(
  event: MouseEvent<HTMLDialogElement> | PointerEvent<HTMLDialogElement>,
) {
  if (event.target !== event.currentTarget) return false;

  const bounds = event.currentTarget.getBoundingClientRect();
  return (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  );
}

export function MobileNavigation({ items, pagePath = "/" }: MobileNavigationProps) {
  const enhanced = useSyncExternalStore(
    subscribeToEnhancement,
    readClientEnhancement,
    readServerEnhancement,
  );
  const readServerLocation = useCallback(() => pagePath, [pagePath]);
  const activeLocation = useSyncExternalStore(
    subscribeToLocation,
    readLocation,
    readServerLocation,
  );
  const hashIndex = activeLocation.indexOf("#");
  const activePath = (hashIndex >= 0
    ? activeLocation.slice(0, hashIndex)
    : activeLocation).replace(/\/+$/, "") || "/";
  const activeHash = hashIndex >= 0 ? activeLocation.slice(hashIndex) : "";
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const backdropPointerDown = useRef(false);
  const focusFrame = useRef<number | null>(null);
  const savedBodyOverflow = useRef<{
    value: string;
    priority: string;
  } | null>(null);
  const pendingNavigation = useRef<{
    hash: string;
    target: HTMLElement;
  } | null>(null);

  const unlockBodyScroll = useCallback(() => {
    const previousOverflow = savedBodyOverflow.current;
    if (!previousOverflow) return;

    if (previousOverflow.value) {
      document.body.style.setProperty(
        "overflow",
        previousOverflow.value,
        previousOverflow.priority,
      );
    } else {
      document.body.style.removeProperty("overflow");
    }
    savedBodyOverflow.current = null;
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const desktop = window.matchMedia("(min-width: 48rem)");
    let desktopHadFocus = document
      .getElementById("desktop-navigation")
      ?.contains(document.activeElement) ?? false;

    const rememberDesktopFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest("#desktop-navigation")) {
        desktopHadFocus = true;
      } else if (target !== document.body || desktop.matches) {
        desktopHadFocus = false;
      }
    };

    const closeOnDesktop = () => {
      if (desktop.matches) {
        if (dialog?.open) dialog.close();
        return;
      }

      const desktopNavigation = document.getElementById("desktop-navigation");
      if (desktopHadFocus || desktopNavigation?.contains(document.activeElement)) {
        desktopHadFocus = false;
        openerRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener("focusin", rememberDesktopFocus);
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      document.removeEventListener("focusin", rememberDesktopFocus);
      desktop.removeEventListener("change", closeOnDesktop);
      if (focusFrame.current !== null) {
        window.cancelAnimationFrame(focusFrame.current);
      }
      unlockBodyScroll();
      if (dialog?.open) dialog.close();
    };
  }, [unlockBodyScroll]);

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    pendingNavigation.current = null;
    dialog.showModal();
    savedBodyOverflow.current = {
      value: document.body.style.getPropertyValue("overflow"),
      priority: document.body.style.getPropertyPriority("overflow"),
    };
    document.body.style.setProperty("overflow", "hidden");
    setIsOpen(true);
    closeRef.current?.focus({ preventScroll: true });
  }

  function handleClose() {
    setIsOpen(false);
    unlockBodyScroll();

    const navigation = pendingNavigation.current;
    pendingNavigation.current = null;

    if (navigation) {
      window.location.assign(navigation.hash);
      focusFrame.current = window.requestAnimationFrame(() => {
        const { target } = navigation;
        if (!target.isConnected) return;

        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
          target.addEventListener(
            "blur",
            () => target.removeAttribute("tabindex"),
            { once: true },
          );
        }
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start", behavior: "auto" });
        focusFrame.current = null;
      });
    } else if (window.matchMedia("(min-width: 48rem)").matches) {
      const desktopTarget = document.querySelector<HTMLAnchorElement>(
        "#desktop-navigation a[aria-current]",
      );
      const firstDesktopLink = document.querySelector<HTMLAnchorElement>(
        "#desktop-navigation a",
      );
      (desktopTarget ?? firstDesktopLink)?.focus();
    } else {
      openerRef.current?.focus({ preventScroll: true });
    }
  }

  function navigateToSection(
    event: MouseEvent<HTMLAnchorElement>,
    href: NavigationItem["href"],
  ) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    ) {
      return;
    }

    const destination = new URL(href, window.location.href);
    if (
      destination.pathname !== window.location.pathname ||
      !destination.hash
    ) {
      dialogRef.current?.close();
      return;
    }

    const target = document.getElementById(destination.hash.slice(1));
    if (target) {
      event.preventDefault();
      pendingNavigation.current = { hash: destination.hash, target };
    }
    dialogRef.current?.close();
  }

  function keepTabFocusInside(event: KeyboardEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget;
    if (event.key !== "Tab" || !dialog.open) return;

    const controls = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        "a[href], button, input, select, textarea, [tabindex]",
      ),
    )
      .filter((control) => {
        const style = window.getComputedStyle(control);
        return (
          control.tabIndex >= 0 &&
          !control.matches(":disabled, [aria-disabled='true']") &&
          !control.closest("[hidden], [inert]") &&
          control.getClientRects().length > 0 &&
          style.visibility !== "hidden" &&
          style.visibility !== "collapse"
        );
      })
      .sort((left, right) => {
        const leftOrder = left.tabIndex > 0 ? left.tabIndex : Infinity;
        const rightOrder = right.tabIndex > 0 ? right.tabIndex : Infinity;
        return leftOrder === rightOrder ? 0 : leftOrder - rightOrder;
      });

    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first || !last) {
      event.preventDefault();
      (closeRef.current ?? dialog).focus();
      return;
    }

    const activeControl = document.activeElement;
    const focusIsInSequence = controls.some(
      (control) => control === activeControl,
    );
    if (event.shiftKey && (activeControl === first || !focusIsInSequence)) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (activeControl === last || !focusIsInSequence)
    ) {
      event.preventDefault();
      first.focus();
    }
  }

  function currentDestination(href: NavigationItem["href"]) {
    const destinationHashIndex = href.indexOf("#");
    if (destinationHashIndex >= 0) {
      const destinationPath = href.slice(0, destinationHashIndex) || "/";
      const destinationHash = href.slice(destinationHashIndex);
      return activePath === destinationPath && activeHash === destinationHash
        ? "location"
        : undefined;
    }

    const destinationPath = href.replace(/\/+$/, "") || "/";
    if (activePath === destinationPath) {
      return destinationPath === "/" && activeHash ? undefined : "page";
    }
    return destinationPath !== "/" && activePath.startsWith(`${destinationPath}/`)
      ? "location"
      : undefined;
  }

  return (
    <div className={styles.navigation} data-enhanced={enhanced ? "true" : undefined}>
      <nav
        id="desktop-navigation"
        className={styles.desktopNavigation}
        aria-label="Ana menü"
      >
        <ul className={styles.desktopList}>
          {items.map((item) => (
            <li key={item.href}>
              <a
                className={styles.desktopLink}
                href={item.href}
                aria-current={currentDestination(item.href)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        ref={openerRef}
        id="mobile-navigation-toggle"
        type="button"
        className={styles.menuToggle}
        aria-label="Menüyü aç"
        aria-haspopup="dialog"
        aria-controls="mobile-navigation-dialog"
        aria-expanded={isOpen}
        onClick={openMenu}
      >
        <Menu size={22} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-navigation-dialog"
        className={styles.drawer}
        aria-labelledby="mobile-navigation-title"
        aria-modal="true"
        onKeyDown={keepTabFocusInside}
        onClose={handleClose}
        onCancel={(event) => {
          event.preventDefault();
          event.currentTarget.close();
        }}
        onPointerDown={(event) => {
          backdropPointerDown.current = isBackdropInteraction(event);
        }}
        onClick={(event) => {
          if (
            backdropPointerDown.current &&
            isBackdropInteraction(event)
          ) {
            event.currentTarget.close();
          }
          backdropPointerDown.current = false;
        }}
      >
        <div className={styles.drawerHeader}>
          <div>
            <p className={styles.drawerEyebrow}>Sayfada gezin</p>
            <h2 id="mobile-navigation-title" className={styles.drawerTitle}>
              Menü
            </h2>
          </div>
          <button
            ref={closeRef}
            id="mobile-navigation-close"
            type="button"
            className={styles.closeButton}
            aria-label="Menüyü kapat"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <nav id="mobile-navigation" aria-label="Mobil ana menü">
          <ul className={styles.mobileList}>
            {items.map((item) => (
              <li key={item.href}>
                <a
                  className={styles.mobileLink}
                  href={item.href}
                  aria-current={currentDestination(item.href)}
                  onClick={(event) => navigateToSection(event, item.href)}
                >
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.drawerNote}>
          İhtiyaç duyduğunuz bölüme doğrudan geçin.
        </p>
      </dialog>
    </div>
  );
}
