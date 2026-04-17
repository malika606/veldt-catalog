import type { PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import type { Product } from "../types/product";

interface FeaturedBeltProps {
  featuredProduct: Product;
  onViewPiece: (product: Product) => void;
}

export function FeaturedBelt({ featuredProduct, onViewPiece }: FeaturedBeltProps) {
  const shouldReduceMotion = useReducedMotion();

  // Pointer tracking for 3D-feel on the visual area
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };

  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const rotateX = useTransform(ySpring, [0, 1], [2, -2]);
  const rotateY = useTransform(xSpring, [0, 1], [-2, 2]);

  // Inner label drifts in opposite direction for subtle depth
  const translateX = useTransform(xSpring, [0, 1], [-4, 4]);
  const translateY = useTransform(ySpring, [0, 1], [-4, 4]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Only track if it's a mouse to avoid weird touch hold states
    if (e.pointerType !== "mouse" || shouldReduceMotion) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handlePointerLeave = () => {
    if (shouldReduceMotion) return;
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <section className="py-20 lg:py-32 bg-[#09090b] text-zinc-200 border-t border-zinc-900/50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="mb-12 lg:mb-20 flex justify-center">
            <span className="text-zinc-500 uppercase tracking-[0.2em] text-xs font-medium">Featured Belt</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            {/* Premium Visual Placeholder */}
            <motion.div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 1200 }}
              className="lg:col-span-7 aspect-square md:aspect-[4/3] w-full bg-gradient-to-tr from-zinc-900 to-zinc-800/80 flex items-center justify-center border border-zinc-800/50 shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-zinc-950/20 mix-blend-overlay"></div>
              <motion.span
                style={shouldReduceMotion ? undefined : { x: translateX, y: translateY }}
                className="text-zinc-600/50 uppercase tracking-widest text-sm font-light z-10 transition-colors duration-700 group-hover:text-zinc-400"
              >
                Visual Area
              </motion.span>
            </motion.div>

            {/* Content Sidebar */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-xs text-zinc-500 font-medium tracking-[0.15em] uppercase mb-4 block">{featuredProduct.category}</span>
              <h3 className="text-3xl lg:text-4xl font-normal text-zinc-100 mb-6 tracking-tight">{featuredProduct.name}</h3>

              <p className="text-base text-zinc-400 leading-relaxed max-w-sm mb-10 font-light">
                {featuredProduct.description}
              </p>

              <div className="flex items-center justify-between border-t border-zinc-800/60 pt-8">
                <span className="text-lg font-light text-zinc-300">${featuredProduct.price}</span>
                <button
                  onClick={() => onViewPiece(featuredProduct)}
                  className="text-xs tracking-[0.1em] uppercase border border-zinc-700 text-zinc-300 px-6 py-3 hover:bg-zinc-100 hover:text-zinc-950 hover:border-zinc-100 transition-all duration-300"
                >
                  View Piece
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
