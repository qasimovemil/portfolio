import { createPortal } from "react-dom";

type Props = {
  show: boolean;
  name?: string;
  position?: "tl" | "tr" | "bl" | "br";
};

export default function PersistentNameBadge({
  show,
  name = "EMIL GASIMOV",
  position = "tl",
}: Props) {
  if (!show) return null;

  return createPortal(
    <>
      <style>{css}</style>
      <div className={`pnb ${pos[position]}`}>
        <div className="pnb__chip" title={name}>
          <span className="pnb__dot" />
          <span className="pnb__text">{name}</span>
        </div>
      </div>
    </>,
    document.body
  );
}

const pos: Record<NonNullable<Props["position"]>, string> = {
  tl: "pnb--tl", tr: "pnb--tr", bl: "pnb--bl", br: "pnb--br",
};

const css = `
.pnb{ position:fixed; z-index:50; pointer-events:none; }
.pnb--tl{ top:18px; left:18px } .pnb--tr{ top:18px; right:18px }
.pnb--bl{ bottom:18px; left:18px } .pnb--br{ bottom:18px; right:18px }

.pnb__chip{
  display:inline-flex; align-items:center; gap:10px;
  padding:10px 14px; border-radius:14px;
  background: rgba(12,14,18,.72);
  border:1px solid rgba(16,233,86,.35);
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 22px rgba(0,0,0,.35);
  pointer-events:auto;
  animation: pnbEnter .45s cubic-bezier(.2,.65,.2,1) .15s both;
}
.pnb__dot{
  width:8px; height:8px; border-radius:50%;
  background: #10e956;
  box-shadow: 0 0 12px rgba(16,233,86,1);
  animation: pnbPulse 2.4s ease-in-out infinite;
}
.pnb__text{
  font-family: var(--font-sans, system-ui, -apple-system, Segoe UI, Roboto, Arial);
  font-size:14px; letter-spacing:.03em; white-space:nowrap;
  color:#eafff4;
  text-shadow:
    0 0 10px rgba(16,233,86,.55),
    0 0 18px rgba(16,233,86,.35);
}

@keyframes pnbEnter { from { opacity:0; transform: translateY(-6px) scale(.98) } to { opacity:1; transform: translateY(0) scale(1) } }
@keyframes pnbPulse { 0%,100% { transform: scale(1) } 50% { transform: scale(1.25) } }
`;
