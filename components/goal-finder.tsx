"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { services } from "@/lib/services";

export function GoalFinder() {
  const [selected, setSelected] = useState(services[0]);
  const result = useRef<HTMLDivElement>(null);

  function choose(service: typeof services[number]) {
    setSelected(service);
    if (window.matchMedia("(max-width: 720px)").matches) {
      // Esperar a que el contenido actualizado tenga su altura definitiva.
      requestAnimationFrame(() => result.current?.scrollIntoView({ block: "nearest" }));
    }
  }

  return (
    <section className="goals page-width section-pad" id="intro">
      <div>
        <p className="eyebrow"><span /> Tu punto de partida</p>
        <h2>¿Qué necesitás <em>conseguir?</em></h2>
        <div className="goal-list" role="group" aria-label="Elegí tu objetivo">
          {services.map(service => (
            <button key={service.href} type="button" aria-pressed={selected.href === service.href}
              aria-controls="recomendacion" onClick={() => choose(service)}>
              <span>{service.goal}</span><ChevronRight size={19} />
            </button>
          ))}
        </div>
      </div>
      <div ref={result} className="recommendation" id="recomendacion" aria-live="polite" aria-atomic="true">
        <div key={selected.href} className="reveal-up">
          <Image src={`/assets${selected.href}.webp`} alt="" unoptimized width={320} height={320} />
          <p className="eyebrow eyebrow--light"><span /> Te recomendamos</p>
          <h3>{selected.title}</h3>
          <p>{selected.approach}</p>
          <Link className="button button--bright" href={selected.href}
            aria-label={`Ver cómo funciona ${selected.title}`}>
            Ver cómo funciona <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
