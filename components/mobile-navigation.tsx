"use client";

import { useRef } from "react";
import { Menu, X } from "lucide-react";
import styles from "./reference-hero.module.css";

type NavigationItem = { label: string; href: string };

export default function MobileNavigation({ items }: { items: NavigationItem[] }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details
      ref={menu}
      className={styles.mobileMenu}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMenu();
          menu.current?.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        <span>Menu</span>
        <Menu className={styles.menuOpenIcon} size={20} aria-hidden="true" />
        <X className={styles.menuCloseIcon} size={20} aria-hidden="true" />
      </summary>
      <nav aria-label="Navegação no celular">
        {items.map(({ label, href }) => (
          <a key={href} href={href} onClick={closeMenu}>{label}</a>
        ))}
      </nav>
    </details>
  );
}
