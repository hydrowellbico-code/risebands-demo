"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link from "@/lib/BaseLink";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { useShell } from "./ShellProvider";
import { withBase } from "@/lib/base";

const MENU = [
  { title: "Home", url: "/" },
  { title: "Contact Us", url: "/pages/contact" },
  { title: "Track my order", url: "/tools/tracking" },
  { title: "Instructions", url: "/pages/instructions" },
  { title: "Best Seller", url: "/products/deaf-band" },
];

// Untyped custom elements from the theme (rendered as plain tags, styled by base.css).
type TagProps = { className?: string; children?: ReactNode; [key: string]: unknown };
const StickyHeader = "sticky-header" as unknown as (props: TagProps) => ReactNode;
const HeaderDrawer = "header-drawer" as unknown as (props: TagProps) => ReactNode;
const DetailsModal = "details-modal" as unknown as (props: TagProps) => ReactNode;

const DURATION = 200; // --duration-default

function CloseIcon({ className = "icon icon-close" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className={className} fill="none" viewBox="0 0 18 17">
      <path
        d="M.865 15.978a.5.5 0 00.707.707l7.433-7.431 7.579 7.282a.501.501 0 00.846-.37.5.5 0 00-.153-.351L9.712 8.546l7.417-7.416a.5.5 0 10-.707-.708L8.991 7.853 1.413.573a.5.5 0 10-.693.72l7.563 7.268-7.418 7.417z"
        fill="currentColor"
      />
    </svg>
  );
}

function SearchIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="31.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="173.4" cy="189.6" r="157" />
      <path d="M430,449.9c-49.2-49.1-98.3-98.2-147.5-147.3" />
    </svg>
  );
}

/** Two-phase open/close so the theme's CSS transitions (details[open].menu-opening) can play. */
function useDetailsToggle(onChange?: (open: boolean) => void) {
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setOpening(true)));
    onChange?.(true);
  }, [onChange]);

  const hide = useCallback(() => {
    setOpening(false);
    timer.current = window.setTimeout(() => setOpen(false), DURATION);
    onChange?.(false);
  }, [onChange]);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { open, opening, show, hide };
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { open: openCart } = useCart();
  const { displayCount } = useShell();
  const sectionRef = useRef<HTMLDivElement>(null);

  const lockBody = useCallback((locked: boolean) => {
    document.body.classList.toggle("overflow-hidden-tablet", locked);
  }, []);
  const menu = useDetailsToggle(lockBody);
  const search = useDetailsToggle();
  const searchInput = useRef<HTMLInputElement>(null);

  // Close the drawer on navigation.
  const { hide: hideMenu } = menu;
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      hideMenu();
    }
  }, [pathname, hideMenu]);

  // sticky-header data-sticky-type="on-scroll-up" (Dawn StickyHeader)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.classList.add("shopify-section-header-sticky");
    let current = 0;
    // Measured once like Dawn (a stuck sticky element's offsetTop follows the scroll position).
    const rect = section.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const bottom = top + rect.height;
    const onScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > current && scrollTop > bottom) {
        section.classList.add("scrolled-past-header");
        requestAnimationFrame(() => {
          section.classList.add("shopify-section-header-hidden", "shopify-section-header-sticky");
        });
      } else if (scrollTop < current && scrollTop > bottom) {
        section.classList.add("scrolled-past-header");
        requestAnimationFrame(() => {
          section.classList.add("shopify-section-header-sticky", "animate");
          section.classList.remove("shopify-section-header-hidden");
        });
      } else if (scrollTop <= top) {
        section.classList.remove("scrolled-past-header");
        requestAnimationFrame(() => {
          section.classList.remove("shopify-section-header-hidden", "animate");
          section.classList.add("shopify-section-header-sticky");
        });
      }
      current = scrollTop;
    };
    window.addEventListener("scroll", onScroll, { passive: false });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc closes menu / search
  useEffect(() => {
    if (!menu.open && !search.open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menu.open) menu.hide();
      if (search.open) search.hide();
    };
    document.addEventListener("keyup", onKey);
    return () => document.removeEventListener("keyup", onKey);
  }, [menu, search]);

  useEffect(() => {
    if (search.open) searchInput.current?.focus();
  }, [search.open]);

  const toggleMenu = (event: MouseEvent) => {
    event.preventDefault();
    if (menu.open) menu.hide();
    else menu.show();
  };
  const toggleSearch = (event: MouseEvent) => {
    event.preventDefault();
    if (search.open) search.hide();
    else search.show();
  };
  const onCartClick = (event: MouseEvent) => {
    event.preventDefault();
    openCart();
  };

  const logo = (
    <Link
      href={withBase("/")}
      className="header__heading-link link link--text focus-inset media media--transparent ratio"
      style={{ "--ratio-percent": "30.305755395683455%" } as React.CSSProperties}
    >
      <img
        src="/risebands-demo/cdn/shop/files/LOGO_RISE.png"
        alt="RISE"
        width={100}
        height={30.305755395683455}
        className="header__heading-logo header__heading-logo--main header__heading-logo--main-desktop"
      />
    </Link>
  );

  return (
    <div
      ref={sectionRef}
      id="shopify-section-sections--32421932630348__header"
      className={`shopify-section shopify-section-group-header-group section-header${menu.open ? " menu-open" : ""}`}
    >
      <StickyHeader
        data-sticky-type="on-scroll-up"
        className="header-wrapper color-background-1 gradient header-wrapper--border-bottom"
      >
        <header
          className="header header--middle-left position-left header--mobile-center page-width header--has-menu"
          style={{ "--icons-thickness": "1.5px" } as React.CSSProperties}
        >
          <HeaderDrawer data-breakpoint="tablet" data-desktop-type="dropdown">
            <details
              id="Details-menu-drawer-container"
              className={`menu-drawer-container${menu.opening ? " menu-opening" : ""}`}
              open={menu.open}
            >
              <summary
                className="header__icon header__icon--menu header__icon--summary link focus-inset"
                aria-label="Menu"
                aria-expanded={menu.open}
                onClick={toggleMenu}
              >
                <span>
                  <div className="icon icon-hamburger icon-hamburger--style_1 icon-hamburger--thickness-1.5">
                    <span>&nbsp;</span>
                    <span>&nbsp;</span>
                    <span>&nbsp;</span>
                  </div>
                  <CloseIcon />
                </span>
              </summary>
              <div id="menu-drawer" className="gradient menu-drawer motion-reduce is-body-scroll" tabIndex={-1}>
                <div className="menu-drawer__container">
                  <div
                    id="HeaderDrawer_Header"
                    className="header-drawer-v2__header menu-drawer__title-and-close-btn color-background-1 gradient"
                  >
                    <div className="header-drawer__header__text">
                      <span className="menu-drawer__title font-headings">Menu</span>
                    </div>
                    <button
                      type="button"
                      className="menu-drawer__close-btn menu-drawer__close-menu-btn header__icon header__icon--menu header__icon--summary link focus-inset flex-center"
                      aria-label="Close"
                      onClick={() => menu.hide()}
                    >
                      <svg className="x-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <line x1="6" y1="6" x2="18" y2="18" />
                        <line x1="18" y1="6" x2="6" y2="18" />
                      </svg>
                    </button>
                  </div>
                  <div id="HeaderDrawer_Body" className="header-drawer-v2__body block-margins color-background-1 gradient">
                    <nav className="menu-drawer__navigation">
                      <ul
                        className="menu-drawer__menu menu-drawer__menu--slide menu-drawer__menu--icon- menu-drawer__menu--highlight- has-submenu list-menu"
                        role="list"
                      >
                        {MENU.map((item) => {
                          const active = pathname === item.url;
                          return (
                            <li key={item.url}>
                              <Link
                                href={withBase(item.url)}
                                className={`menu-drawer__menu-item font- list-menu__item link link--text focus-inset${active ? " menu-drawer__menu-item--active" : ""}`}
                                aria-current={active ? "page" : undefined}
                                onClick={() => menu.hide()}
                              >
                                {item.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </details>
          </HeaderDrawer>

          {isHome ? <h1 className="header__heading">{logo}</h1> : logo}

          <nav className="header__inline-menu">
            <ul className="list-menu list-menu--inline" role="list">
              {MENU.map((item) => {
                const active = pathname === item.url;
                return (
                  <li key={item.url}>
                    <Link
                      href={withBase(item.url)}
                      className="header__menu-item header__menu-item--main list-menu__item link link--text focus-inset"
                      aria-current={active ? "page" : undefined}
                    >
                      {active ? <span className="header__active-menu-item-v2 color-accent-1">{item.title}</span> : <span>{item.title}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header__icons">
            <DetailsModal className="header__search">
              <details open={search.open} className={search.opening ? "menu-opening" : undefined}>
                <summary
                  className="header__icon header__icon--search header__icon--summary link focus-inset modal__toggle"
                  aria-haspopup="dialog"
                  aria-label="Search"
                  onClick={toggleSearch}
                >
                  <span>
                    <SearchIcon className="modal__toggle-open icon icon-search" />
                    <CloseIcon className="modal__toggle-close icon icon-close" />
                  </span>
                </summary>
                <div className="search-modal modal__content gradient" role="dialog" aria-modal="true" aria-label="Search">
                  <div className="modal-overlay" onClick={() => search.hide()} />
                  <div className="search-modal__content search-modal__content--right search-modal__content-bottom" tabIndex={-1}>
                    <form
                      action={withBase("/search")}
                      method="get"
                      role="search"
                      className="search search-modal__form search-modal__form--border-light search-modal__form--polyfill"
                    >
                      <div className="field">
                        <input
                          ref={searchInput}
                          className="search__input field__input"
                          id="Search-In-Modal"
                          type="search"
                          name="q"
                          defaultValue=""
                          placeholder="Search"
                          autoCorrect="off"
                          autoComplete="off"
                          autoCapitalize="off"
                          spellCheck={false}
                        />
                        <label className="field__label" htmlFor="Search-In-Modal">
                          Search
                        </label>
                        <button className="search__button field__button" aria-label="Search">
                          <svg className="icon icon-search" aria-hidden="true" focusable="false" viewBox="0 0 18 19" fill="none">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M11.03 11.68A5.784 5.784 0 112.85 3.5a5.784 5.784 0 018.18 8.18zm.26 1.12a6.78 6.78 0 11.72-.7l5.4 5.4a.5.5 0 11-.71.7l-5.41-5.4z"
                              fill="currentColor"
                            />
                          </svg>
                        </button>
                      </div>
                    </form>
                    <button
                      type="button"
                      className="search-modal__close-button modal__close-button link link--text focus-inset"
                      aria-label="Close"
                      onClick={() => search.hide()}
                    >
                      <CloseIcon />
                    </button>
                  </div>
                </div>
              </details>
            </DetailsModal>
            <Link href={withBase("/account/login")} className="header__icon header__icon--account link focus-inset small-hide">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
                className="icon icon-account"
                viewBox="0 0 446.39 472"
                fill="none"
                stroke="currentColor"
                strokeWidth="31.5"
              >
                <circle cx="224.54" cy="104.61" r="92.11" />
                <path
                  d="M39.77,473.68H458.12c2.49-19.77,7.92-83.12-32.66-131.67C379.69,287.25,307,287.43,250,287.68c-56.42.25-131.08.57-177.28,57.17C33.34,393.08,37.58,454.06,39.77,473.68Z"
                  transform="translate(-25.95 -14.18)"
                />
              </svg>
              <span className="visually-hidden">Log in</span>
            </Link>
            <Link href={withBase("/cart")} className="header__icon header__icon--cart link focus-inset" id="cart-icon-bubble" onClick={onCartClick}>
              <svg
                className="icon icon-cart"
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 396.275 500"
                style={{ transform: "scale(0.9)" }}
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="31.5"
              >
                <path d="m35.69 118.336 327.683 -0.892q8.03 183.025 16.172 365.827H16.73Z" />
                <path d="M114.098 117.444V102.61a85.88 85.88 0 1 1 171.649 0v14.834" />
                <path d="M111.086 168.86a85.88 85.88 0 0 0 168.191 0" />
              </svg>
              <span className="visually-hidden">Cart</span>
              {displayCount > 0 && (
                <div className="cart-count-bubble">
                  <span aria-hidden="true">{displayCount}</span>
                  <span className="visually-hidden">{displayCount} items</span>
                </div>
              )}
            </Link>
          </div>
        </header>
      </StickyHeader>
    </div>
  );
}
