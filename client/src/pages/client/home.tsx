import { useState } from "react";
import RoarDockIntroOverlayText from "../../components/overlays/RoarIntroOverlay";
import Hero from "../../components/overlays/Hero";
import Tooling from "../../components/overlays/Tooling";
import ProjectsSection from "../../components/overlays/ProjectsSection";
import Featured from "../../components/overlays/Featured";
import Quote from "../../components/overlays/Quote";
import Connect from "../../components/overlays/Connect";

export default function Home() {
  const [introOpen, setIntroOpen] = useState(true);  
  const [showMain, setShowMain] = useState(false);   

  return (
    <>
      {introOpen && (
        <RoarDockIntroOverlayText
          open={introOpen}
          name="Emil Qasimov"
          stroke="#10e956"
          bg="#000"
          revealMs={6000}  
          holdMs={800}
          dockMs={900}
          onDocked={() => {
            setIntroOpen(false);
            setShowMain(true);
          }}
        />
      )}

      {showMain && (
        <main style={{ background: "#0a0c10", color: "#eafff4" }}>
         <Hero/>
         <Tooling/>
         <ProjectsSection/>
         <Featured/>
         <Quote/>
         <Connect/>
        </main>
      )}
    </>
  );
}
