"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { primaryNavigation } from "@/lib/navigation/navigation-config";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    firstLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <div className="mobile-navigation">
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation-panel"
          aria-label="Mobile navigation"
        >
          <ul>
            {primaryNavigation.flatMap((group) =>
              group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    ref={
                      group === primaryNavigation[0]
                        ? firstLinkRef
                        : undefined
                    }
                    href={item.href}
                    onClick={handleClose}
                  >
                    {item.label}
                  </Link>
                </li>
              )),
            )}
          </ul>
        </nav>
      )}
    </div>
  );
}