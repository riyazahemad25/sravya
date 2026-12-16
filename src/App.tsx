import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AudioProvider } from "./audio";
import Intro from "./components/Intro";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Bts from "./components/Bts";
import BlueGallery from "./components/BlueGallery";
import Memories from "./components/Memories";
import CakeVideo from "./components/CakeVideo";
import Letter from "./components/Letter";
import Surprises from "./components/Surprises";
import Finale from "./components/Finale";
export default function App() {
  const [entered, setE] = useState(false);
  const [run, setRun] = useState(0);
  return (
    <AudioProvider>
      <AnimatePresence>
        {!entered && <Intro key="i" onEnter={() => setE(true)} />}
      </AnimatePresence>
      {entered && (
        <main key={run}>
          <Header />
          <Hero />
          <BlueGallery />
          <Bts />
          <Memories />
          <CakeVideo />
          <Letter />
          <Surprises />
          <Finale
            onReplay={() => {
              setE(false);
              setRun((r) => r + 1);
              scrollTo({ top: 0 });
            }}
          />
        </main>
      )}
    </AudioProvider>
  );
}
