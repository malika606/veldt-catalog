import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "../types/product";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  // Handle body scroll locking and Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-12">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-zinc-950/90 backdrop-blur-sm z-[-1]"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Content */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-zinc-900 border border-zinc-800 w-full max-w-5xl overflow-hidden relative shadow-2xl shadow-black flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 text-zinc-300 hover:text-white transition-colors p-2 bg-zinc-950/40 backdrop-blur-sm md:bg-transparent rounded-full md:rounded-none"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6L18 18" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Visual Area */}
            <div className="md:w-1/2 aspect-[16/9] md:aspect-auto bg-gradient-to-tr from-zinc-950 to-zinc-800/50 relative overflow-hidden flex items-center justify-center min-h-[160px] md:min-h-full shrink-0">
               <div className="absolute inset-0 bg-zinc-950/20 mix-blend-overlay"></div>
               <span className="text-zinc-600/50 uppercase tracking-[0.2em] text-sm font-light z-10">
                 Visual Area
               </span>
            </div>

            {/* Content Area */}
            <div className="md:w-1/2 p-5 sm:p-8 lg:p-14 flex flex-col overflow-y-auto">
              <div>
                <span className="text-[10px] sm:text-xs text-zinc-500 font-medium tracking-[0.15em] uppercase mb-4 block">
                  {product.category}
                </span>
                <h2 id="modal-title" className="text-2xl sm:text-3xl lg:text-4xl font-normal text-zinc-100 tracking-tight mb-3 sm:mb-4">
                  {product.name}
                </h2>
                <div className="text-xl font-light text-zinc-300 mb-8">${product.price}</div>
              </div>

              <p className="text-zinc-400 font-light leading-relaxed mb-12">
                {product.description}
              </p>

              {/* Details Block */}
              <div className="border border-zinc-800/60 p-6 mb-12">
                <ul className="space-y-3 text-sm font-light text-zinc-400">
                  <li className="flex justify-between">
                    <span className="text-zinc-500">Material</span>
                    <span className="text-zinc-200">Full-grain leather</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-zinc-500">Finish</span>
                    <span className="text-zinc-200">Cold silver hardware</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-zinc-500">Line</span>
                    <span className="text-zinc-200">VELDT core selection</span>
                  </li>
                </ul>
              </div>

              {/* CTA */}
              <div className="mt-auto pt-6">
                <button
                  className="w-full bg-zinc-800/80 border border-zinc-700/60 text-zinc-200 uppercase tracking-[0.1em] text-xs font-medium py-4 sm:py-5 hover:bg-zinc-700 hover:text-white transition-all duration-300 hover:border-zinc-500"
                  onClick={() => alert(`Added ${product.name} to selection.`)}
                >
                  Add to selection
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
