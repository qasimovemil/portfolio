// type Social = { label: string; href: string };
// type Props = {
//   name?: string;
//   role?: string;
//   avatar?: string;
//   bioLines?: string[];
//   socials?: Social[];
// };

// export default function AboutMeCard({
//   name = "Emil Gasimov",
//   role = "Frontend Developer · React/TypeScript",
//   avatar,
//   bioLines = [
//     "💡 UI/UX və incə animasiyalar",
//     "⚡ Fikri interaktiv məhsula çevirirəm",
//     "🧼 Clean code · real təsir",
//   ],
//   socials = [
//     { label: "GitHub", href: "https://github.com/" },
//     { label: "LinkedIn", href: "https://linkedin.com/" },
//   ],
// }: Props) {
//   return (
//     <>
//       <style>{css}</style>
//       <div className="amc">
//         {avatar ? (
//           <img className="amc__avatar" src={avatar} alt={name} />
//         ) : (
//           <div className="amc__avatar amc__avatar--fallback">{name[0]}</div>
//         )}

//         <h2 className="amc__name">{name}</h2>
//         <h3 className="amc__role">{role}</h3>

//         <ul className="amc__list">
//           {bioLines.map((line, i) => (
//             <li key={i} style={{ ["--i" as any]: i }}>{line}</li>
//           ))}
//         </ul>

//         <div className="amc__socials">
//           {socials.map((s, i) => (
//             <a key={i} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// const css = `
// .amc{
//   width:min(92vw,760px);
//   padding:clamp(16px,2.8vmin,32px) clamp(18px,3.2vmin,40px);
//   border-radius:20px;
//   border:1px solid rgba(16,233,86,.28);
//   background:
//     linear-gradient(180deg, rgba(16,233,86,.10), rgba(16,233,86,.04)),
//     rgba(10,12,16,.72);
//   backdrop-filter: blur(12px) saturate(120%);
//   color:#eafff4;
//   box-shadow:0 10px 40px rgba(0,0,0,.45), inset 0 0 40px rgba(16,233,86,.06);
//   text-align:center;
//   transform:translateY(10px) scale(.98);
//   opacity:0;
//   animation:amcIn .6s cubic-bezier(.2,.65,.2,1) forwards;
// }
// .amc__avatar{
//   width:96px;height:96px;border-radius:50%;
//   border:3px solid #10e956; box-shadow:0 0 20px rgba(16,233,86,.6);
//   object-fit:cover; margin:0 auto 12px auto;
//   animation:pop .5s ease-out .15s both;
// }
// .amc__avatar--fallback{
//   display:grid;place-items:center;font-weight:800;font-size:40px;
//   color:#08250f;background:linear-gradient(180deg,#86ffb5,#10e956);
// }
// .amc__name{
//   margin:0; font-size:clamp(20px,3.2vmin,28px); color:#bfffd5;
//   text-shadow:0 0 16px rgba(16,233,86,.35);
// }
// .amc__role{ margin:.25rem 0 1rem; font-weight:500; opacity:.9 }
// .amc__list{
//   list-style:none; padding:0; margin:0 0 .6rem 0;
//   display:grid; gap:10px; text-align:left;
// }
// .amc__list li{
//   font-size:clamp(14px,2.4vmin,18px); line-height:1.45; letter-spacing:.01em;
//   display:grid; grid-template-columns:10px 1fr; align-items:start; gap:10px;
//   opacity:0; transform:translateY(8px);
//   animation:stagger .5s ease-out calc(.35s + (var(--i)*.12s)) forwards;
// }
// .amc__list li::before{
//   content:""; width:8px; height:8px; margin-top:.45em; border-radius:50%;
//   background:#10e956; box-shadow:0 0 10px rgba(16,233,86,.9);
// }
// .amc__socials{
//   margin-top:.6rem; display:flex; gap:12px; justify-content:center;
// }
// .amc__socials a{
//   font-size:14px; color:#10e956; padding:.4rem .7rem; border-radius:10px;
//   background:rgba(16,233,86,.08); border:1px solid rgba(16,233,86,.25);
//   text-decoration:none; transition:transform .15s ease, background .15s;
// }
// .amc__socials a:hover{ transform:translateY(-2px); background:rgba(16,233,86,.14) }
// @keyframes amcIn { to{ opacity:1; transform:translateY(0) scale(1) } }
// @keyframes pop  { from{transform:scale(.8)} to{transform:scale(1)} }
// @keyframes stagger { to{ opacity:1; transform:translateY(0) } }
// `;
