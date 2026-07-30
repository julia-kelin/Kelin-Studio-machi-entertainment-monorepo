import Link from "next/link";
import { CATEGORIES, categorySlug } from "@/lib/data/events";
import { CATEGORY_ICONS } from "@/components/ui/Icons";
import s from "./Rail.module.css";

/** Round category glyphs. Scrolls horizontally below 900px. */
export function CategoryStrip() {
  return (
    <div className={s.catStrip}>
      {CATEGORIES.map((c) => {
        const Icon = CATEGORY_ICONS[c];
        return (
          <Link key={c} href={`/category/${categorySlug(c)}`} className={s.catBtn}>
            <span className={s.catCircle}>
              <Icon size={26} />
            </span>
            {c}
          </Link>
        );
      })}
    </div>
  );
}
