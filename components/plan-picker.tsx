"use client";

import { useEffect, useState, type ReactNode } from "react";

export function PlanPicker({ ads, community }: { ads: ReactNode; community: ReactNode }) {
  const [content, setContent] = useState<boolean | null>(null);

  useEffect(() => {
    function followLink() {
      if (location.hash === "#planes-community-manager") setContent(true);
      else if (location.hash === "#planes-publicidad") setContent(false);
      else setContent(previous => previous ?? false);
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  function choose(next: boolean) {
    setContent(next);
    const hash = next ? "#planes-community-manager" : "#planes-publicidad";
    history.replaceState(history.state, "", hash);
  }

  return (
    <div className="plan-picker">
      <div className="plan-switch" role="group" aria-label="Tipo de plan">
        <button id="planes-publicidad" aria-pressed={content === false} aria-controls="grupo-ads" onClick={() => choose(false)}>Publicidad</button>
        <button id="planes-community-manager" aria-pressed={content === true} aria-controls="grupo-redes" onClick={() => choose(true)}>Redes sociales</button>
      </div>
      <div id="grupo-ads" hidden={content === true}>{ads}</div>
      <div id="grupo-redes" hidden={content === false}>{community}</div>
    </div>
  );
}
