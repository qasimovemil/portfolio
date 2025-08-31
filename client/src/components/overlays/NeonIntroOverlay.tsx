// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";

// type Props = {
//   open: boolean;
//   name?: string;
//   bg?: string;
//   revealMs?: number;   // yazının açılması (mask reveal) müddəti
//   holdMs?: number;     // bitəndən sonra kiçik pauza
//   dockMs?: number;     // yuxarı süzülmə müddəti
//   onDocked?: () => void;
// };

// export default function NeonDockIntroOverlay({
//   open,
//   name = "Emil Qasimov",
//   bg = "#000",
//   revealMs = 6000,
//   holdMs = 800,
//   dockMs = 900,
//   onDocked,
// }: Props) {
//   const [phase, setPhase] = useState<"reveal" | "docking" | "docked">("reveal");
//   const textRef = useRef<HTMLSpanElement>(null);

//   // Auto-fit: mətni 92vw içində sığdır
//   useLayoutEffect(() => {
//     if (!open) return;
//     const fit = () => {
//       const el = textRef.current;
//       if (!el) return;
//       // real eni ölç, 92vw-ə sığdır
//       const maxWidth = Math.min(window.innerWidth * 0.92, 1400);
//       // əvvəl miqyası 1 et, sonra ölç
//       el.style.setProperty("--scale", "1");
//       const w = el.scrollWidth || el.getBoundingClientRect().width || 1;
//       const s = Math.min(1, maxWidth / w);
//       el.style.setProperty("--scale", String(s));
//     };
//     fit();
//     const ro = new ResizeObserver(fit);
//     ro.observe(document.documentElement);
//     window.addEventListener("resize", fit);
//     return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
//   }, [open]);

//   useEffect(() => {
//     if (!open) return;
//     setPhase("reveal");
//     const t1 = setTimeout(() => setPhase("docking"), revealMs + holdMs);
//     const t2 = setTimeout(() => { setPhase("docked"); onDocked?.(); }, revealMs + holdMs + dockMs);
//     return () => { clearTimeout(t1); clearTimeout(t2); };
//   }, [open, revealMs, holdMs, dockMs, onDocked]);

//   if (!open) return null;

//   return createPortal(
//     <>
//       <style>{css}</style>
//       <div
//         className={[
//           "nd__backdrop",
//           phase !== "reveal" ? "nd--fadeBg" : "",
//           phase === "docking" ? "nd--docking" : "",
//           phase === "docked" ? "nd--docked" : "",
//         ].join(" ")}
//         style={{ backgroundColor: bg }}
//       >
//         <div
//           className="nd__wrap"
//           style={
//             phase === "docking" || phase === "docked"
//               ? { transitionDuration: `${dockMs}ms` }
//               : undefined
//           }
//         >
//           <h1 className="neonName" aria-label={name}>
//             <span
//               ref={textRef}
//               className="neonName__text"
//               style={
//                 {
//                   ["--reveal-ms" as any]: `${revealMs}ms`,
//                   ["--sweep-ms"  as any]: `${revealMs}ms`,
//                   ["--overlay-bg" as any]: bg,
//                 } as React.CSSProperties
//               }
//             >
//               {name}
//             </span>
//           </h1>
//         </div>
//       </div>
//     </>,
//     document.body
//   );
// }

// const css = `
// .nd__backdrop{
//   position:fixed; inset:0; z-index:9999; display:grid; place-items:center;
//   transition: background-color .6s ease-in, opacity .6s ease-in;
// }
// .nd--fadeBg{ background-color: transparent !important; }
// .nd--docked{ pointer-events:none } /* kontentə klik mümkün olsun */

// .nd__wrap{
//   will-change: transform;
//   transform: translateY(0) scale(1);
//   transition: transform .9s cubic-bezier(.2,.65,.2,1);
//   transform-origin: center top;
// }

// /* yuxarı dock: mərkəzdən yuxarıya süzülüb “header” kimi qalsın */
// .nd--docking .nd__wrap, .nd--docked .nd__wrap{
//   transform: translateY(-40vh) scale(.42);
// }

// /* ===== Neon ad (HTML + mask) — SVG YOXDUR → kəsmə problemləri yoxdur ===== */
// .neonName{ margin:0; }
// .neonName__text{
//   --glow:#10e956;
//   --scale:1;
//   display:inline-block;
//   white-space:nowrap;
//   font-family: var(--font-hero, "Rajdhani", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif);
//   font-weight:800; letter-spacing:.08em; text-transform:uppercase;
//   font-size: clamp(56px, 18vw, 220px);     /* iri ölçü */
//   transform: scale(var(--scale));          /* auto-fit */
//   transform-origin: center;
//   color: transparent;
//   -webkit-text-stroke: 2.6px var(--glow);
//   text-shadow: 0 0 14px rgba(16,233,86,.55), 0 0 28px rgba(16,233,86,.35);

//   position:relative;
// }
// .neonName__text::after{
//   /* mask: soldan sağa açılma (reveal) */
//   content:"";
//   position:absolute; inset:0;
//   background: var(--overlay-bg,#000);
//   transform: translateX(0%);
//   animation: ndReveal var(--reveal-ms) cubic-bezier(.2,.85,.2,1) forwards;
// }
// .neonName__text::before{
//   /* parlaq sweep xətti */
//   content:"";
//   position:absolute; top:-10%; bottom:-10%; left:0;
//   width:12%;
//   background: linear-gradient(90deg, transparent, rgba(16,233,86,.9), transparent);
//   filter: blur(4px) drop-shadow(0 0 18px rgba(16,233,86,.7));
//   transform: translateX(-20%);
//   animation: ndSweep var(--sweep-ms) cubic-bezier(.2,.85,.2,1) forwards;
//   pointer-events:none;
// }

// /* Animations */
// @keyframes ndReveal { to { transform: translateX(100%) } }
// @keyframes ndSweep  { to { transform: translateX(120%) } }

// @media (prefers-reduced-motion: reduce){
//   .neonName__text::after, .neonName__text::before{ animation:none; transform:none }
//   .nd__wrap{ transition:none }
// }
// `;
