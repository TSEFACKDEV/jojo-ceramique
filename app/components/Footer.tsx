'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-6">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">
              <span className="text-blue-400">JOJO</span> CERAMIQUE
            </h3>
            <p className="text-gray-400 text-sm">
              L'excellence italienne à Yaoundé. Spécialiste des carreaux premium pour vos projets les plus ambitieux.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              <li><Link href="#home" className="text-gray-400 hover:text-white transition-colors">Accueil</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#products" className="text-gray-400 hover:text-white transition-colors">Produits</Link></li>
              <li><Link href="#about" className="text-gray-400 hover:text-white transition-colors">À propos</Link></li>
              <li><Link href="#suppliers" className="text-gray-400 hover:text-white transition-colors">Fournisseurs</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center space-x-2">
                <HiLocationMarker className="w-4 h-4" />
                <span>Yaoundé, Cameroun</span>
              </li>
              <li className="flex items-center space-x-2">
                <HiPhone className="w-4 h-4" />
                <span>+237 6 XX XX XX XX</span>
              </li>
              <li className="flex items-center space-x-2">
                <HiMail className="w-4 h-4" />
                <span>contact@jojoceramique.com</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2024 JOJO CERAMIQUE. Tous droits réservés. Situé à Yaoundé, Cameroun.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;