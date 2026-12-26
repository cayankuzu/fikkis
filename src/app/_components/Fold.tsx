"use client";

import { useState, type ReactNode } from "react";

/** Olduğu yerde açılıp kapanan alan. İçerik ilk açılışta yüklenir, sonra kalır. */
export function Fold({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  const [used, setUsed] = useState(open);
  if (open && !used) setUsed(true);

  return (
    <div id={id} className="fold" data-open={open || undefined} inert={!open}>
      <div>{used ? children : null}</div>
    </div>
  );
}
