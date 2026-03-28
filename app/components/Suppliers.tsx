'use client';

import { motion } from 'framer-motion';
import { HiExternalLink } from 'react-icons/hi';
import AnimatedSection from './AnimatedSection';

const suppliers = [
  {
    name: 'CERAMICHE CESAR',
    website: 'https://www.caesar.it/en/',
    logo: '/images/suppliers/caesar-logo.png',
    description: 'Leader italien dans la production de carreaux en céramique et porcelaine haut de gamme.',
    country: 'Italie',
    specialties: ['Marbre', 'Pierre Naturelle', 'Effet Bois'],
  },
  {
    name: 'RAGNO',
    website: 'https://www.ragno.co.uk/',
    logo: '/images/suppliers/ragno-logo.png',
    description: 'Marque italienne prestigieuse offrant des solutions innovantes et design.',
    country: 'Italie',
    specialties: ['Porcelaine', 'Céramique', 'Extérieur'],
  },
  {
    name: 'CERAMICAS Y ACABADOS EL MOLINO',
    website: 'https://www.elmolino.es/',
    logo: '/images/suppliers/molino-logo.png',
    description: 'Expert espagnol dans les finitions céramiques authentiques et rustiques.',
    country: 'Espagne',
    specialties: ['Rustique', 'Traditionnel', 'Contemporain'],
  },
];

const Suppliers = () => {
  return (
    <section id="suppliers" className="py-20 bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="text-blue-600 font-semibold uppercase tracking-wide">Nos Partenaires</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-4">
            Fournisseurs d'Exception
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nous collaborons avec les plus grandes marques européennes pour vous offrir l'excellence
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {suppliers.map((supplier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-md">
                  <img
                    src={supplier.logo}
                    alt={supplier.name}
                    className="w-24 h-24 object-contain"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-center mb-2">{supplier.name}</h3>
              <p className="text-sm text-blue-600 text-center mb-3">{supplier.country}</p>
              <p className="text-gray-600 text-center mb-4">{supplier.description}</p>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {supplier.specialties.map((specialty, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
              <a
                href={supplier.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full gap-2 text-blue-600 hover:text-blue-700 font-semibold"
              >
                Visiter le site
                <HiExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Suppliers;