import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "SHARE",
    desc: "Share what you're building.",
  },
  {
    num: "02",
    title: "DISCOVER",
    desc: "Find people with complementary skills and interests.",
  },
  {
    num: "03",
    title: "CONNECT",
    desc: "Bring the right people together around the idea.",
  },
  {
    num: "04",
    title: "BUILD",
    desc: "Turn the idea into a real project.",
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white dark:bg-zinc-950 border-y border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">How Veyra Works</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="absolute top-8 left-0 right-0 h-px bg-zinc-200 dark:bg-zinc-800 hidden lg:block -z-10"></div>
          
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-xl font-mono font-bold mb-6 text-zinc-900 dark:text-zinc-400">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-wide text-zinc-900 dark:text-white">{step.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
