import { motion } from "framer-motion";

export function Hero({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  return (
    <section className="relative pt-24 md:pt-32 pb-20 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Text Content */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-300 text-sm font-medium mb-6 border border-zinc-200 dark:border-zinc-700/50"
          >
            <span className="flex h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-100 animate-pulse"></span>
            Veyra Early Access
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-6"
          >
            Build the right team around your idea.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-lg leading-relaxed"
          >
            Veyra helps early builders find collaborators, form teams, and turn ideas into real projects.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={onJoinWaitlist}
              className="px-8 py-4 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:focus:ring-offset-black"
            >
              Join the Waitlist
            </button>
            <a
              href="#how-it-works"
              className="px-8 py-4 rounded-xl bg-transparent border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900 text-base font-medium transition-colors text-center focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:focus:ring-offset-black"
            >
              See How It Works
            </a>
          </motion.div>
        </div>

        {/* Visual Metaphor */}
        <div className="relative h-[400px] lg:h-[500px] flex items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-100 to-transparent dark:from-zinc-900/50 dark:to-transparent rounded-3xl -z-10"></div>
          
          <div className="relative w-full max-w-sm lg:max-w-md aspect-square">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-2xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-center z-20"
            >
              <div className="text-center">
                <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 mx-auto mb-2 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-zinc-900 dark:text-white">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-xs font-bold tracking-widest uppercase text-zinc-900 dark:text-white">Idea</span>
              </div>
            </motion.div>

            {/* Nodes */}
            <Node delay={1.5} x="-40%" y="-40%" label="Developer" />
            <Node delay={2.0} x="40%" y="-30%" label="Designer" />
            <Node delay={2.5} x="-30%" y="40%" label="Product" />
            <Node delay={3.0} x="35%" y="35%" label="Growth" />

            {/* Connections */}
            <Connection delay={1.8} x1="50%" y1="50%" x2="10%" y2="10%" />
            <Connection delay={2.3} x1="50%" y1="50%" x2="90%" y2="20%" />
            <Connection delay={2.8} x1="50%" y1="50%" x2="20%" y2="90%" />
            <Connection delay={3.3} x1="50%" y1="50%" x2="85%" y2="85%" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Node({ delay, x, y, label }: { delay: number; x: string; y: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, type: "spring", bounce: 0.4 }}
      style={{ top: `calc(50% + ${y})`, left: `calc(50% + ${x})` }}
      className="absolute -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white dark:bg-zinc-900 shadow-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center z-30"
    >
      <span className="text-[10px] font-semibold tracking-wider uppercase text-zinc-600 dark:text-zinc-400">{label}</span>
    </motion.div>
  );
}

function Connection({ delay, x1, y1, x2, y2 }: { delay: number; x1: string; y1: string; x2: string; y2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full z-10">
      <motion.line
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.3 }}
        transition={{ duration: 1, delay, ease: "easeInOut" }}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 4"
        className="text-zinc-400 dark:text-zinc-600"
      />
    </svg>
  );
}
