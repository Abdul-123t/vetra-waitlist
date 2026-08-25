import { motion } from "framer-motion";

export function VeyraDifference() {
  return (
    <section id="why-veyra" className="py-32 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
              Don't just meet people. Build with them.
            </h2>
            <p className="text-lg text-zinc-400 mb-10 max-w-lg">
              Traditional platforms focus on profiles, connections, and followers. 
              Veyra focuses on ideas, skills, compatibility, and building teams that actually ship.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800"
            >
              <span className="text-xs font-bold tracking-widest text-zinc-500 uppercase block mb-6">Traditional</span>
              <ul className="space-y-4 text-zinc-600 font-medium">
                <li className="line-through decoration-zinc-700">Profiles</li>
                <li className="line-through decoration-zinc-700">Connections</li>
                <li className="line-through decoration-zinc-700">Messages</li>
                <li className="line-through decoration-zinc-700">Followers</li>
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl"
            >
              <span className="text-xs font-bold tracking-widest text-white uppercase block mb-6">Veyra</span>
              <ul className="space-y-4 text-zinc-100 font-medium">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Ideas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Skills
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Compatibility
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Teams
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Projects
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
