import { motion } from "framer-motion";

export function CraftStory() {
  return (
    <section className="py-32 bg-zinc-900 border-y border-zinc-800/50">
      <div className="max-w-3xl mx-auto px-8 text-center">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-2xl lg:text-3xl font-normal mb-8 text-zinc-100 tracking-tight">
            Hardware. Weight. Restraint.
          </h2>
          <p className="text-base lg:text-lg leading-loose text-zinc-400 max-w-2xl mx-auto font-light">
            Cut from dense leather and finished with cold-toned hardware, each piece is built to hold shape and attention.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
