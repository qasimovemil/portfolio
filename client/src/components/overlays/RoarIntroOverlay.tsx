import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  open: boolean;
  name?: string;
  stroke?: string;
  bg?: string;
  revealMs?: number;
  holdMs?: number;
  dockMs?: number;     // yuxarı qalxıb solma müddəti
  onDocked?: () => void;
};

export default function RoarDockIntroOverlayText({
  open,
  name = "Emil Qasimov",
  stroke = "#10e956",
  bg = "#000",
  revealMs = 6000,
  holdMs = 800,
  dockMs = 900,
  onDocked,
}: Props) {
  const [phase, setPhase] = useState<"reveal" | "docking" | "docked">("reveal");

  useEffect(() => {
    if (!open) return;
    setPhase("reveal");

    const t1 = setTimeout(() => setPhase("docking"), revealMs + holdMs);
    const t2 = setTimeout(() => {
      setPhase("docked");
      onDocked?.();               // istəsən burada parent-də state-lə overlay-i söndür
    }, revealMs + holdMs + dockMs);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [open, revealMs, holdMs, dockMs, onDocked]);

  // ✅ phase "docked" olanda component özünü gizlədir – geri qayıtma yoxdur
  if (!open || phase === "docked") return null;

  return createPortal(
    <>
      <style>{css}</style>
      <div
        className={[
          "rd__backdrop",
          phase === "docking" ? "rd--docking" : "",
        ].join(" ")}
        style={{ backgroundColor: bg, ["--dockMs" as any]: `${dockMs}ms` }}
      >
        <div className="rd__wrap">
          <svg
            className="rd__svg"
            viewBox="0 0 800 160" // SVG ölçüsünü böyüdürüq
            width="75vw"          // genişliyi artırırıq
            height="160"
            preserveAspectRatio="xMidYMid meet"
            xmlns="http://www.w3.org/2000/svg"
            aria-label={name}
          >
            <g>
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="rg-stroke"
                stroke={stroke}
                style={
                  {
                    ["--draw-ms" as any]: `${revealMs}ms`,
                    ["--fill-delay" as any]: `${Math.max(revealMs - 800, 0)}ms`,
                  } as React.CSSProperties
                }
              >
                {name}
              </text>
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="rg-fill"
                fill={stroke}
                style={{ ["--fill-delay" as any]: `${Math.max(revealMs - 800, 0)}ms` } as React.CSSProperties}
              >
                {name}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </>,
    document.body
  );
}

const css = `
.rd__backdrop{
  position:fixed; inset:0; z-index:9999; display:grid; place-items:center;
  transition: opacity var(--dockMs,900ms) ease;
}

.rd__wrap{ width:75vw; max-width:95vw; will-change: transform, opacity; }
.rd__svg{ overflow:visible; }

/* ===== yazı animasiyası ===== */
.rg-stroke, .rg-fill{
  font-family: var(--font-hero, "Rajdhani", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif);
  font-weight:800; letter-spacing:.06em; text-transform:uppercase;
  font-size: clamp(48px, 10vw, 12vw); /* font-size böyüdüldü */
}
.rg-stroke{
  fill:none; stroke-width:3.6; stroke-linecap:round;
  stroke-dasharray: 3200; stroke-dashoffset: 3200; /* dash array artırıldı */
  animation: draw var(--draw-ms) cubic-bezier(.2,.85,.2,1) forwards,
             glow 2.4s ease-in-out 1.2s 2 alternate;
  filter: drop-shadow(0 0 12px rgba(16,233,86,.45));
}
.rg-fill{ opacity:0; animation: fillIn .7s ease-out var(--fill-delay) forwards; }

@keyframes draw { to { stroke-dashoffset: 0 } }
@keyframes glow { 0%,100%{filter:drop-shadow(0 0 12px rgba(16,233,86,.45))} 50%{filter:drop-shadow(0 0 28px rgba(16,233,86,.85))} }
@keyframes fillIn { to { opacity: .95 } }

/* motion-reduce */
@media (prefers-reduced-motion: reduce){
  .rg-stroke{ animation:none; stroke-dashoffset:0 }
  .rg-fill{ animation:none; opacity:.95 }
  .rd__wrap{ transition:none }
}
`;
