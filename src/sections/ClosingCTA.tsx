import { motion } from "framer-motion";

export function ClosingCTA() {
  return (
    <section className="py-32 bg-zinc-950 text-center flex flex-col items-center justify-center">
      <motion.div
         initial={{ opacity: 0 }}
         whileInView={{ opacity: 1 }}
         transition={{ duration: 1 }}
         viewport={{ once: true }}
         className="max-w-md mx-auto px-8 w-full"
      >
        <h2 className="text-3xl font-normal mb-4 text-zinc-100 tracking-tight">Enter the collection.</h2>
        <p className="text-zinc-500 mb-12 font-light">
          For those who notice the difference.
        </p>
        <button className="w-full sm:w-auto px-10 py-4 bg-zinc-100 text-zinc-950 text-xs uppercase tracking-[0.1em] font-medium hover:bg-zinc-300 hover:text-black transition-colors duration-300">
          Explore VELDT
        </button>
      </motion.div>
    </section>
  );
}
