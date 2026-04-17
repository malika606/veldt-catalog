import { useState } from 'react';
import { Hero } from './sections/Hero';
import { FeaturedBelt } from './sections/FeaturedBelt';
import { Catalog } from './sections/Catalog';
import { CraftStory } from './sections/CraftStory';
import { ClosingCTA } from './sections/ClosingCTA';
import { ProductModal } from './components/ProductModal';
import { products } from './data/products';
import type { Product } from './types/product';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const featuredProduct = products.find(p => p.id === 'rivet-line') || products[0];

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-50 font-sans selection:bg-zinc-800 relative">
      <Hero />
      <FeaturedBelt featuredProduct={featuredProduct} onViewPiece={handleOpenModal} />
      <Catalog onProductSelect={handleOpenModal} />
      <CraftStory />
      <ClosingCTA />
      
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
