import { motion } from "framer-motion";

export function Philosophy() {
  return (
    <section className="py-32 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.2] mb-8">
            The next great project might already exist as an idea in someone's head.
          </h2>
          <p className="text-xl md:text-2xl text-zinc-400 font-medium">
            What it needs is the right people.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
