"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/*
 * Interactive 3D background: a perspective field of points rolling like a market surface, coloured from
 * FinBridge blue (valleys) to FinBridge orange (peaks). Pointer or finger position tilts the camera;
 * a tap, click or drag sends ripples through the surface.
 * Plain canvas 2D with a hand-rolled projection, so no 3D library ships to the client.
 * Paused when off screen or the tab is hidden; reduced motion draws one still frame and ignores input.
 */

const COLS = 70;
const ROWS = 34;
const SPAN = 3.2; // half-width of the field in world units
const DEPTH = 6; // how far the field runs into the distance
const NEAR = 1.1; // distance from camera to the front row
const CAM_Y = 0.9; // camera height above the surface
const MAX_RIPPLES = 8;

// Valley -> mid -> peak colours (logo blue, light blue, logo orange).
const STOPS = [
  [36, 82, 141],
  [90, 167, 230],
  [231, 71, 37],
] as const;

function colour(v: number) {
  const t = Math.min(1, Math.max(0, v));
  const [a, b, k] = t < 0.6 ? [STOPS[0], STOPS[1], t / 0.6] : [STOPS[1], STOPS[2], (t - 0.6) / 0.4];
  return [0, 1, 2].map((i) => Math.round(a[i]! + (b[i]! - a[i]!) * k)).join(",");
}

type Ripple = { x: number; z: number; born: number; amp: number };

export function Terrain({
  className,
  horizon = 0.42,
  strength = 1,
}: {
  className?: string;
  /** Vertical position of the horizon as a fraction of the height. */
  horizon?: number;
  /** Overall opacity multiplier, lower behind dense text. */
  strength?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let f = 0; // focal length in px
    let raf = 0;
    let running = false;
    const start = performance.now();
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const ripples: Ripple[] = [];
    let lastTrail = 0;

    const now = () => (performance.now() - start) / 1000;

    const surface = (x: number, z: number, t: number) => {
      let y =
        Math.sin(x * 1.3 + t * 0.55) * 0.2 +
        Math.cos(z * 1.1 - t * 0.7) * 0.2 +
        Math.sin((x + z) * 0.7 + t * 0.35) * 0.12;
      for (const r of ripples) {
        const age = t - r.born;
        const d = Math.hypot(x - r.x, z - r.z);
        y += r.amp * Math.exp(-age * 0.9) * Math.exp(-d * 0.9) * Math.sin(d * 7 - age * 7);
      }
      return y;
    };

    const draw = (t: number) => {
      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;
      while (ripples.length && t - ripples[0]!.born > 5) ripples.shift();

      ctx.clearRect(0, 0, w, h);
      const yaw = tilt.x * 0.35;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const hz = h * (horizon + tilt.y * 0.04);
      const camY = CAM_Y + tilt.y * 0.15;

      // Back to front so near points paint over far ones.
      for (let r = ROWS - 1; r >= 0; r--) {
        const z0 = (r / (ROWS - 1)) * DEPTH;
        const fade = 1 - r / (ROWS - 1);
        const alpha = (0.2 + fade * 0.8) * strength;
        let started = false;
        ctx.beginPath();
        const pts: [number, number, number, number][] = [];
        for (let c = 0; c < COLS; c++) {
          const x0 = (c / (COLS - 1) - 0.5) * 2 * SPAN;
          const y = surface(x0, z0, t);
          // Rotate around the vertical axis, then project.
          const x = x0 * cy - (z0 - DEPTH / 2) * sy;
          const z = x0 * sy + (z0 - DEPTH / 2) * cy + DEPTH / 2 + NEAR;
          if (z <= 0.2) continue;
          const px = w / 2 + (x / z) * f;
          const py = hz + ((camY - y) / z) * f * 0.55;
          if (started) ctx.lineTo(px, py);
          else {
            ctx.moveTo(px, py);
            started = true;
          }
          pts.push([px, py, y, z]);
        }
        ctx.strokeStyle = `rgba(36,82,141,${alpha * 0.32})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        for (const [px, py, y, z] of pts) {
          const size = Math.max(1, 4.4 / z);
          ctx.fillStyle = `rgba(${colour((y + 0.45) / 0.9)},${alpha})`;
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      }
    };

    const frame = () => {
      draw(now());
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = host.clientWidth;
      h = host.clientHeight;
      f = Math.max(w, 640) * 0.55;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce || !running) draw(now());
    };

    // Screen point -> spot on the surface (assumes flat ground, good enough to aim a ripple).
    const ripple = (clientX: number, clientY: number, amp: number) => {
      const rect = host.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const hz = h * horizon;
      if (py <= hz + 4) return;
      const z = Math.min(DEPTH + NEAR, (CAM_Y * f * 0.55) / (py - hz));
      const x = ((px - w / 2) / f) * z;
      ripples.push({ x, z: z - NEAR, born: now(), amp });
      if (ripples.length > MAX_RIPPLES) ripples.shift();
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      tilt.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      tilt.ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      const t = performance.now();
      if (e.pointerType !== "mouse" || e.buttons) {
        if (t - lastTrail > 90) {
          ripple(e.clientX, e.clientY, 0.12);
          lastTrail = t;
        }
      } else if (t - lastTrail > 260) {
        ripple(e.clientX, e.clientY, 0.05);
        lastTrail = t;
      }
    };
    const onDown = (e: PointerEvent) => ripple(e.clientX, e.clientY, 0.32);
    const onLeave = () => {
      tilt.tx = 0;
      tilt.ty = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? play() : pause()));
    io.observe(host);
    if (!reduce) {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerdown", onDown, { passive: true });
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [horizon, strength]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 size-full", className)}
    />
  );
}
