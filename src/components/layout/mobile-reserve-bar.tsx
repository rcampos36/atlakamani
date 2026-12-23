"use client";

import { useEffect, useState } from "react";
import { ReserveButton } from "@/components/reservation/reservation-provider";

/** Appears after the first screen and steps aside once the page offers its own reserve action. */
export function MobileReserveBar({ label, price }: { label: string; price: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const end = document.querySelector("[data-reserve-end]");
      const pastStart = window.scrollY > window.innerHeight * 0.6;
      const reachedEnd = end ? end.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
      setVisible(pastStart && !reachedEnd);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <aside
      aria-label={label}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 bg-ivory px-[var(--edge)] pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-ink shadow-[0_-1px_0_rgb(116_101_88/0.3)] transition-transform duration-500 ease-tide sm:hidden ${
        visible ? "" : "translate-y-[calc(100%+2px)]"
      }`}
    >
      <p className="text-[0.9375rem] leading-tight">{price}</p>
      <ReserveButton className="!min-h-11 !px-6">{label}</ReserveButton>
    </aside>
  );
}
