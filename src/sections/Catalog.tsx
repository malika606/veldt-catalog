import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "../data/products";
import type { Category, Product } from "../types/product";

interface CatalogProps {
  onProductSelect: (product: Product) => void;
}

export function Catalog({ onProductSelect }: CatalogProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | Category>("All");
  const filters: ("All" | Category)[] = ["All", "Heavy Hardware", "Minimal", "Limited"];

  const filteredProducts = activeFilter === "All"
    ? products
    : products.filter(p => p.category === activeFilter);

  return (
    <section className="py-20 lg:py-32 bg-zinc-950 text-white" id="catalog">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <div className="mb-16 lg:mb-24 flex flex-col items-center">
          <span className="text-zinc-500 uppercase tracking-[0.2em] text-xs font-medium mb-6 block">Collection</span>
          <h2 className="text-3xl md:text-4xl font-normal text-zinc-100 tracking-tight">The Collection</h2>
        </div>

        {/* Refined Filter Bar */}
        <div className="flex flex-col items-center mb-12 lg:mb-20">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-4 border-b border-zinc-900 pb-6 w-full max-w-2xl">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`text-xs uppercase tracking-[0.1em] transition-colors duration-300 relative ${isActive
                      ? "text-zinc-200"
                      : "text-zinc-500 hover:text-zinc-300"
                    }`}
                >
                  {filter}
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterDot"
                      className="absolute -bottom-[25px] left-1/2 -translate-x-1/2 w-1 h-1 bg-zinc-300 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <motion.span
            key={activeFilter}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-zinc-600 font-light tracking-wider"
          >
            {filteredProducts.length} pieces
          </motion.span>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer flex flex-col outline-none"
                onClick={() => onProductSelect(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onProductSelect(product);
                  }
                }}
              >
                <div className="aspect-[3/4] bg-zinc-900 border border-transparent group-hover:border-zinc-800/80 transition-all duration-700 ease-out mb-6 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 to-zinc-800/30 opacity-50"></div>
                  <span className="text-zinc-700/50 text-sm font-light uppercase tracking-widest z-10 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-1">
                    {product.name}
                  </span>
                </div>

                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-base font-normal text-zinc-200 tracking-tight group-hover:text-white transition-colors duration-500">
                      {product.name}
                    </h3>
                    <span className="text-sm font-light text-zinc-400">${product.price}</span>
                  </div>
                  <span className="text-[10px] tracking-[0.1em] text-zinc-600 uppercase mb-3 transition-colors duration-500 group-hover:text-zinc-500">
                    {product.category}
                  </span>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light mt-auto transition-colors duration-500 group-hover:text-zinc-400">
                    {product.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
