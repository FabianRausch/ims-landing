"use client";

import { Orbit, Pause, Play, Waves } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { drawScene, makeStars } from "@/lib/scene";

type Scene = "orbit" | "wave";

export function MotionStage({ initialScene = "orbit" }: { initialScene?: Scene }) {
  const [scene, setScene] = useState<Scene>(initialScene);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      let paused = false;
      try { paused = sessionStorage.getItem("impulso-paused") === "true"; } catch {}
      setPlaying(!reduced.matches && !paused);
    };
    update();
    setAvailable(true);
    reduced.addEventListener("change", update);
    return () => reduced.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const surface = canvas.current;
    const film = video.current;
    if (!surface || !film) return;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const stars = makeStars();
    let visible = false, frame = 0, last = 0, time = 0, mouse = 0, target = 0;
    const paint = () => drawScene(ctx, stars, scene, time, mouse);
    function tick(now: number) {
      if (now - last >= 32) {
        time += last ? Math.min((now - last) / 1000, .08) : 0;
        last = now;
        mouse += (target - mouse) * .06;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    const refresh = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!playing || !visible || document.hidden) {
        film.pause();
        return;
      }
      void film.play().catch(() => { /* The poster remains visible if autoplay is blocked. */ });
      frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(([entry]) => {
      const size = Math.min(1250, Math.round(entry.contentRect.width * Math.min(devicePixelRatio, 1.6)));
      if (size > 0) {
        surface.width = surface.height = size;
        paint();
      }
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const move = (e: PointerEvent) => { target = e.clientX / window.innerWidth - .5; };
    resize.observe(surface);
    observer.observe(film);
    document.addEventListener("visibilitychange", refresh);
    if (playing) window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      film.pause();
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [playing, scene]);

  function toggle() {
    try { sessionStorage.setItem("impulso-paused", String(playing)); } catch {}
    setPlaying(!playing);
  }

  return (
    <div className="motion-stage">
      <div className="motion-art" aria-hidden="true">
        <canvas ref={canvas} />
        <video ref={video} muted playsInline loop preload="none" poster="/assets/impulso.webp" width="900" height="900">
          <source media="(max-width: 720px)" src="/assets/impulso-sm.mp4" type="video/mp4" />
          <source src="/assets/impulso.mp4" type="video/mp4" />
        </video>
      </div>
      {available && (
        <div className="motion-controls" role="group" aria-label="Animación de portada">
          <button type="button" aria-pressed={scene === "orbit"} onClick={() => setScene("orbit")}><Orbit size={15} /> Órbita</button>
          <button type="button" aria-pressed={scene === "wave"} onClick={() => setScene("wave")}><Waves size={15} /> Aura</button>
          <button type="button" onClick={toggle} aria-label={playing ? "Pausar animación" : "Reproducir animación"}>
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>
      )}
    </div>
  );
}
