'use client';

import { Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface MenuItem {
  href: string;
  label: string;
  dropdown?: { href: string; label: string }[];
}

const MENU_ITEMS: MenuItem[] = [
  { href: '/about', label: 'About' },
  {
    href: '/projects',
    label: 'Projects',
    dropdown: [
      { href: '/projects/fantasy-novel', label: 'Fantasy Novel' }
    ]
  },
  {
    href: '/characters',
    label: 'Characters',
    dropdown: [
      { href: '/characters/fantasy-novel', label: 'Fantasy Novel' }
    ]
  },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact' },
];

const HOVER_CLOSE_DELAY_MS = 200;

const submenuId = (item: MenuItem, layout: 'desktop' | 'mobile') =>
  `submenu-${layout}-${item.label.toLowerCase()}`;

/**
 * Navigation Component
 *
 * Main navigation menu featuring:
 * - Responsive desktop/mobile layouts
 * - Disclosure-style submenus: each parent is a real link, with a separate
 *   button that shows or hides its list of sub-pages
 * - Submenus open on hover (desktop) or by clicking the chevron button
 * - Escape closes menus and returns focus to the button that opened them
 * - Clicking outside, or navigating, closes menus
 * - Active link highlighting
 *
 * @component
 */
export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const navRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const toggleRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus when the route changes (including browser back/forward).
  // Adjusting state during render is React's recommended alternative to an effect here.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
    setOpenDropdown(null);
  }

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openOnHover = (href: string) => {
    cancelClose();
    setOpenDropdown(href);
  };

  const closeOnHoverOut = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenDropdown(null), HOVER_CLOSE_DELAY_MS);
  };

  const toggleDropdown = (href: string) => {
    cancelClose();
    setOpenDropdown((current) => (current === href ? null : href));
  };

  // Clear any pending hover timer on unmount
  useEffect(() => cancelClose, []);

  // Escape closes the open menu and returns focus to the button that opened it;
  // clicking outside the navigation closes everything.
  useEffect(() => {
    if (!isOpen && !openDropdown) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (openDropdown) {
        // Return focus to whichever chevron button (desktop or mobile) is visible
        const toggle = [toggleRefs.current[openDropdown], toggleRefs.current[`${openDropdown}-mobile`]]
          .find((el) => el && el.offsetParent !== null);
        setOpenDropdown(null);
        toggle?.focus();
      } else {
        setIsOpen(false);
        mobileButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setOpenDropdown(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen, openDropdown]);

  // Close a desktop submenu once keyboard focus leaves it and its link/button.
  const handleDesktopBlur = (e: React.FocusEvent<HTMLDivElement>, href: string) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null) && openDropdown === href) {
      setOpenDropdown(null);
    }
  };

  const isActive = (href: string) => pathname === href;
  const isSectionActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const desktopLinkClass = (active: boolean) =>
    `text-sm font-medium hover:text-gray-200 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-md px-2 py-1 ${
      active ? 'text-white' : 'text-gray-300'
    }`;

  const mobileLinkClass = (active: boolean) =>
    `block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors outline-none focus-visible:bg-gray-100 dark:focus-visible:bg-gray-700 ${
      active ? 'text-black dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'
    }`;

  return (
    <nav ref={navRef} className="flex items-center" aria-label="Main navigation">
      {/* Desktop Navigation */}
      <ul className="hidden md:flex items-center gap-8">
        {MENU_ITEMS.map((item) => {
          const expanded = openDropdown === item.href;
          return (
            <li key={item.href} className="relative flex items-center">
              {item.dropdown ? (
                <div
                  className="relative flex items-center"
                  onMouseEnter={() => openOnHover(item.href)}
                  onMouseLeave={closeOnHoverOut}
                  onBlur={(e) => handleDesktopBlur(e, item.href)}
                >
                  <Link
                    href={item.href}
                    className={desktopLinkClass(isSectionActive(item.href))}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    ref={(el) => { toggleRefs.current[item.href] = el; }}
                    className="p-1 -ml-1 rounded-md text-gray-300 hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                    aria-expanded={expanded}
                    aria-controls={submenuId(item, 'desktop')}
                    aria-label={`${item.label} pages`}
                    onClick={(e) => {
                      // A mouse click arrives after hover already opened the list, so keep it
                      // open; keyboard activation (detail === 0) toggles.
                      if (e.detail === 0) toggleDropdown(item.href);
                      else openOnHover(item.href);
                    }}
                  >
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {/* pt-1 keeps the hover area continuous between the trigger and the list */}
                  <div className={`absolute top-full left-0 pt-1 z-50 ${expanded ? '' : 'hidden'}`}>
                    <ul
                      id={submenuId(item, 'desktop')}
                      className="w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2"
                    >
                      {item.dropdown.map((dropdownItem) => (
                        <li key={dropdownItem.href}>
                          <Link
                            href={dropdownItem.href}
                            className={`block px-4 py-2.5 text-sm hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors outline-none focus-visible:bg-purple-50 dark:focus-visible:bg-purple-900/20 ${
                              isActive(dropdownItem.href)
                                ? 'text-purple-600 dark:text-purple-400 font-medium bg-purple-50 dark:bg-purple-900/20'
                                : 'text-gray-700 dark:text-gray-300'
                            }`}
                            aria-current={isActive(dropdownItem.href) ? 'page' : undefined}
                            onClick={() => setOpenDropdown(null)}
                          >
                            {dropdownItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={desktopLinkClass(isActive(item.href))}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <button
          type="button"
          ref={mobileButtonRef}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>

        <ul
          id="mobile-menu"
          className={`absolute top-16 right-8 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 z-50 ${isOpen ? '' : 'hidden'}`}
        >
          {MENU_ITEMS.map((item) => {
            const expanded = openDropdown === item.href;
            return (
              <li key={item.href}>
                {item.dropdown ? (
                  <>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className={`flex-1 ${mobileLinkClass(isSectionActive(item.href))}`}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        ref={(el) => { toggleRefs.current[`${item.href}-mobile`] = el; }}
                        className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors outline-none focus-visible:bg-gray-100 dark:focus-visible:bg-gray-700"
                        aria-expanded={expanded}
                        aria-controls={submenuId(item, 'mobile')}
                        aria-label={`${item.label} pages`}
                        onClick={() => toggleDropdown(item.href)}
                      >
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                    <ul id={submenuId(item, 'mobile')} className={`pl-4 ${expanded ? '' : 'hidden'}`}>
                      {item.dropdown.map((dropdownItem) => (
                        <li key={dropdownItem.href}>
                          <Link
                            href={dropdownItem.href}
                            className={mobileLinkClass(isActive(dropdownItem.href))}
                            aria-current={isActive(dropdownItem.href) ? 'page' : undefined}
                            onClick={() => {
                              setIsOpen(false);
                              setOpenDropdown(null);
                            }}
                          >
                            {dropdownItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={mobileLinkClass(isActive(item.href))}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
