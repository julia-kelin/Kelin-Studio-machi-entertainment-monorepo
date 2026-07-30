"use client";

import { useRouter } from "next/navigation";
import { DESTINATIONS } from "@/lib/data/events";
import { useApp } from "@/lib/state/AppProvider";
import s from "./Rail.module.css";

/** "Machi across the region" — picking a city sets it globally, then hops to
 *  the city hub, matching the prototype's behaviour. */
export function DestinationRail() {
  const router = useRouter();
  const { setCity } = useApp();

  return (
    <div className="rail rail--bleed">
      {DESTINATIONS.map((d) => (
        <button
          key={d.name}
          type="button"
          className={s.destTile}
          onClick={() => {
            setCity(d.name);
            router.push("/browse");
          }}
        >
          <span aria-hidden="true" className={s.destPhoto} style={{ backgroundImage: `url(${d.img})` }} />
          <span aria-hidden="true" className={s.destScrim} />
          <span className={s.destName}>{d.name}</span>
          <span className={s.destCount}>{d.count}</span>
        </button>
      ))}
    </div>
  );
}
