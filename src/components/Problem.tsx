import { motion } from "framer-motion";

export function Problem() {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
            Great ideas need more than one person.
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            An idea can be powerful. But turning it into something real often requires people with different skills, perspectives, and ambition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            "I have an idea.",
            "I need a developer.",
            "I need a designer.",
            "I need someone who understands the market.",
            "I need people who actually want to build.",
          ].map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">"{text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
