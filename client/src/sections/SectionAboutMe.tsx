export default function SectionAboutMe() {
  return (
    <>
      <style>{css}</style>
      <section className="aboutSec" id="about">
        <div className="aboutSec__inner">
          <h2>About me</h2>
          <p>
            Frontend · React/TypeScript. Minimal dizayn, incə animasiya və real
            istifadəçi dəyərinə fokuslanıram. Performans və təmiz kod prioritetdir.
          </p>
          <ul>
            <li>UI/UX düşüncəsi ilə komponent dizaynı</li>
            <li>Design systems və reuse strategiyası</li>
            <li>Micro-interactions və motion</li>
          </ul>
        </div>
      </section>
    </>
  );
}

const css = `
.aboutSec{
  background: #0a0c10;
  color: #eafff4;
  padding: clamp(32px, 8vmin, 96px) 16px;
}
.aboutSec__inner{
  max-width: 960px; margin: 0 auto;
}
.aboutSec h2{
  margin: 0 0 12px 0;
  font-size: clamp(22px, 4.2vmin, 36px);
  color: #bfffd5;
  text-shadow: 0 0 14px rgba(16,233,86,.35);
}
.aboutSec p{
  margin: 0 0 14px 0;
  opacity: .9;
  line-height: 1.55;
  font-size: clamp(14px, 2.4vmin, 18px);
}
.aboutSec ul{
  margin: 12px 0 0; padding: 0; list-style: none;
  display: grid; gap: 8px;
}
.aboutSec li{
  position: relative; padding-left: 14px;
  font-size: clamp(14px, 2.2vmin, 17px);
  line-height: 1.5;
}
.aboutSec li::before{
  content:""; position:absolute; left:0; top:.6em;
  width:8px; height:8px; border-radius:50%;
  background:#10e956; box-shadow:0 0 10px rgba(16,233,86,.9);
}
`;
