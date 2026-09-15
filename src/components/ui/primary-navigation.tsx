import Link from "next/link";

import { primaryNavigation } from "@/lib/navigation/navigation-config";

export function PrimaryNavigation() {
  return (
    <nav aria-label="Primary navigation">
      <ul>
        {primaryNavigation.map((group) =>
          group.items.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          )),
        )}
      </ul>
    </nav>
  );
}