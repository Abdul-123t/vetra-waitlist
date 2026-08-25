import { motion } from "framer-motion";

const types = [
  {
    title: "FOUNDERS",
    desc: "You have the vision. Find the people to help build it."
  },
  {
    title: "DEVELOPERS",
    desc: "Find projects where your skills can create something meaningful."
  },
  {
    title: "DESIGNERS",
    desc: "Turn your craft into products people can experience."
  },
  {
    title: "PRODUCT BUILDERS",
    desc: "Find ambitious people and ideas worth pursuing."
  },
  {
    title: "STUDENTS",
    desc: "Stop waiting for the perfect opportunity. Build one."
  },
  {
    title: "CREATORS",
    desc: "Bring the right skills around the ideas you want to make real."
  }
];

export function BuilderTypes() {
  return (
    <section id="for-builders" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
            Built for people who build.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {types.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors group"
            >
              <h3 className="text-sm font-bold tracking-widest text-zinc-900 dark:text-zinc-100 mb-4">{type.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors">
                {type.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
