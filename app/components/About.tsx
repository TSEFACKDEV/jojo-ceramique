'use client';

import { motion } from 'framer-motion';
import { HiCheck, HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi';
import AnimatedSection from './AnimatedSection';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection className="order-2 md:order-1">
            <span className="text-blue-600 font-semibold uppercase tracking-wide">À Propos de Nous</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-4">
              JOJO CERAMIQUE
            </h2>
            <p className="text-gray-600 mb-4">
              Basée au Cameroun, JOJO CERAMIQUE est votre partenaire de confiance pour tous vos projets de revêtements de sol et muraux. Nous nous spécialisons dans l'importation et la distribution de carreaux italiens et espagnols de la plus haute qualité.
            </p>
            <p className="text-gray-600 mb-6">
              Notre passion pour l'excellence nous pousse à sélectionner uniquement les meilleurs produits auprès de fournisseurs prestigieux comme CERAMICHE CESAR, RAGNO et CERAMICAS Y ACABADOS EL MOLINO.
            </p>
            
            <div className="space-y-3 mb-6">
              {[
                'Carreaux italiens et espagnols premium',
                'Conseil d\'experts personnalisé',
                'Livraison rapide à Yaoundé et partout au Cameroun',
                'Service de pose professionnel',
                'Garantie qualité fabricant',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <HiCheck className="text-blue-600 w-5 h-5" />
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-3">
                <HiLocationMarker className="text-blue-600 w-5 h-5" />
                <span className="text-gray-700">Cameroun</span>
              </div>
              <div className="flex items-center space-x-3">
                <HiPhone className="text-blue-600 w-5 h-5" />
                <span className="text-gray-700">+237 6 55 10 48 74</span>
              </div>
              <div className="flex items-center space-x-3">
                <HiMail className="text-blue-600 w-5 h-5" />
                <span className="text-gray-700">josephelouga1@gmail.com</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-200 rounded-lg -z-10"></div>
              <img
                src="/images/about/showroom.jpg"
                alt="Showroom JOJO CERAMIQUE"
                className="rounded-lg shadow-xl w-full h-auto"
              />
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-black/10 rounded-lg -z-10"></div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;