'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiStar } from 'react-icons/hi';
import AnimatedSection from './AnimatedSection';

const products = [
  {
    id: 1,
    name: 'Marble Elegance',
    collection: 'Premium Marble',
    supplier: 'CERAMICHE CESAR',
    image: '/images/products/caesar/marble-collection.jpg',
    description: 'Marbre italien de première qualité, parfait pour les intérieurs luxueux.',
    category: 'premium',
    price: 'Sur devis',
  },
  {
    id: 2,
    name: 'Stone Collection',
    collection: 'Natural Stone',
    supplier: 'CERAMICHE CESAR',
    image: '/images/products/caesar/stone-collection.jpg',
    description: 'Pierre naturelle pour un rendu authentique et élégant.',
    category: 'premium',
    price: 'Sur devis',
  },
  {
    id: 3,
    name: 'Porcelain Tiles',
    collection: 'Premium Porcelain',
    supplier: 'RAGNO',
    image: '/images/products/ragno/porcelain-tiles.jpg',
    description: 'Carreaux en porcelaine haute résistance, idéaux pour tous les espaces.',
    category: 'premium',
    price: 'Sur devis',
  },
  {
    id: 4,
    name: 'Rustic Series',
    collection: 'Rustic Charm',
    supplier: 'CERAMICAS Y ACABADOS EL MOLINO',
    image: '/images/products/molino/rustic-series.jpg',
    description: 'Style rustique espagnol pour un charme authentique.',
    category: 'rustic',
    price: 'Sur devis',
  },
  {
    id: 5,
    name: 'Modern Series',
    collection: 'Contemporary',
    supplier: 'CERAMICAS Y ACABADOS EL MOLINO',
    image: '/images/products/molino/modern-series.jpg',
    description: 'Design moderne et épuré pour des intérieurs contemporains.',
    category: 'modern',
    price: 'Sur devis',
  },
  {
    id: 6,
    name: 'Wood Collection',
    collection: 'Wood Effect',
    supplier: 'CERAMICHE CESAR',
    image: '/images/products/caesar/wood-collection.jpg',
    description: 'Effet bois réaliste avec la durabilité de la céramique.',
    category: 'modern',
    price: 'Sur devis',
  },
];

const Products = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="text-blue-600 font-semibold uppercase tracking-wide">Nos Produits</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-4">
            Collections Exclusives
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Découvrez nos carreaux italiens et espagnols d'exception
          </p>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            {['all', 'premium', 'modern', 'rustic'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  filter === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {cat === 'all' ? 'Tous' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.supplier.split(' ')[0]}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{product.collection}</p>
                  <p className="text-gray-500 text-sm mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-600 font-semibold">{product.price}</span>
                    <button className="text-blue-600 hover:text-blue-700 font-semibold">
                      En savoir plus →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Product Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProduct(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="grid md:grid-cols-2 gap-6 p-6">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-96 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{selectedProduct.name}</h3>
                    <p className="text-gray-600 mb-2">{selectedProduct.collection}</p>
                    <p className="text-blue-600 font-semibold mb-4">{selectedProduct.supplier}</p>
                    <p className="text-gray-700 mb-6">{selectedProduct.description}</p>
                    <div className="border-t pt-4">
                      <p className="font-semibold mb-2">Caractéristiques :</p>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>Qualité premium italienne/espagnole</li>
                        <li>Haute résistance et durabilité</li>
                        <li>Finition impeccable</li>
                        <li>Garantie fabricant</li>
                      </ul>
                    </div>
                    <button
                      onClick={() => window.location.href = '/contact'}
                      className="mt-6 w-full btn-primary"
                    >
                      Demander un devis
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Products;