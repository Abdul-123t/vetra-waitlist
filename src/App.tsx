import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Problem } from "./components/Problem";
import { Philosophy } from "./components/Philosophy";
import { HowItWorks } from "./components/HowItWorks";
import { BuilderTypes } from "./components/BuilderTypes";
import { VeyraDifference } from "./components/VeyraDifference";
import { EarlyAccess } from "./components/EarlyAccess";
import { Footer } from "./components/Footer";
import { WaitlistModal } from "./components/WaitlistModal";

export default function App() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800">
      <Navbar onJoinWaitlist={() => setWaitlistOpen(true)} />
      
      <main>
        <Hero onJoinWaitlist={() => setWaitlistOpen(true)} />
        <Problem />
        <Philosophy />
        <HowItWorks />
        <BuilderTypes />
        <VeyraDifference />
        <EarlyAccess onJoinWaitlist={() => setWaitlistOpen(true)} />
      </main>

      <Footer onJoinWaitlist={() => setWaitlistOpen(true)} />

      <WaitlistModal 
        isOpen={waitlistOpen} 
        onClose={() => setWaitlistOpen(false)} 
      />
    </div>
  );
}
