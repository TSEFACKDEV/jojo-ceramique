'use client';

import { motion } from 'framer-motion';
import { HiOutlineTruck, HiOutlineCog, HiOutlineSupport } from 'react-icons/hi';
import AnimatedSection from './AnimatedSection';

const services = [
  {
    icon: HiOutlineCog,
    title: 'Conseil Personnalisé',
    description: 'Notre équipe d\'experts vous guide dans le choix des carreaux parfaits pour votre projet.',
    image: '/images/services/consultation.jpg',
  },
  {
    icon: HiOutlineTruck,
    title: 'Livraison Express',
    description: 'Livraison rapide et sécurisée à Yaoundé et dans tout le Cameroun.',
    image: '/images/services/delivery.jpg',
  },
  {
    icon: HiOutlineSupport,
    title: 'Pose Professionnelle',
    description: 'Service de pose par des artisans qualifiés pour un résultat impeccable.',
    image: '/images/services/installation.jpg',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="text-blue-600 font-semibold uppercase tracking-wide">Nos Services</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-4">
            Excellence et Professionnalisme
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des services sur mesure pour concrétiser vos projets les plus ambitieux
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <service.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;