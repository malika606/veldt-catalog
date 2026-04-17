import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 p-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-4xl mx-auto flex flex-col items-center px-4 sm:px-8"
      >
        <div className="flex items-center gap-4 mb-8 md:mb-10">
          <div className="h-[1px] w-8 bg-zinc-800"></div>
          <span className="text-zinc-400 tracking-[0.2em] text-xs font-medium uppercase">VELDT</span>
          <div className="h-[1px] w-8 bg-zinc-800"></div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight mb-6 md:mb-8 text-zinc-50 leading-[1.15]">
          Built in black.<br />
          Finished in silver.
        </h1>

        <p className="text-base md:text-lg text-zinc-500 max-w-md mx-auto leading-relaxed font-light">
          A dark editorial catalog shaped by leather, hardware, and controlled presence.
        </p>
      </motion.div>
    </section>
  );
}
