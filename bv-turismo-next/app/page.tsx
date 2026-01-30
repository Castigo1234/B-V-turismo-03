'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import AnimatedDiferenciais from '@/components/AnimatedDiferenciais';
import AboutSection from '@/components/AboutSection';
import PromotionsSection from '@/components/PromotionsSection';
import GallerySection from '@/components/GallerySection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import TravelCard from '@/components/TravelCard';
import TravelModal from '@/components/TravelModal';
import { travels, Travel } from '@/data/travels';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTravel, setSelectedTravel] = useState<Travel | null>(null);

  const openModal = (travel: Travel) => {
    setSelectedTravel(travel);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTravel(null);
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-vinho-escuro text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-5 max-w-[1200px]">
          <p className="uppercase tracking-[3px] text-sm text-creme mb-3">B&V Turismo</p>
          <h1 className="font-playfair text-3xl md:text-5xl font-bold mb-5 leading-tight">
            Viver é a melhor viagem.
          </h1>
          <p className="text-base md:text-lg max-w-2xl mx-auto mb-8 text-gray-300">
            Somos B&V Turismo, e estamos prontas para organizar sua próxima experiência inesquecível.
            Explore nossos destinos, saia da rotina e aproveite a vida!
          </p>
          <a
            href="#viagens"
            className="inline-block bg-vermelho-terra hover:bg-creme hover:text-vinho-escuro text-white font-semibold py-3 px-8 rounded-full uppercase tracking-wide transition-all duration-300 hover:-translate-y-1 shadow-lg text-sm"
          >
            Ver Destinos
          </a>
        </div>
      </section>

      {/* Diferenciais */}
      <AnimatedDiferenciais />

      {/* About Section */}
      <AboutSection />

      {/* Promotions Section */}
      <PromotionsSection />

      {/* Travel Cards */}
      <section id="viagens" className="pt-20 pb-0 bg-gray-100">
        <div className="container mx-auto px-5 max-w-[1200px]">
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-vinho-escuro mb-12">
            Próximas Viagens
          </h2>
          <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-vinho-escuro scrollbar-track-gray-200 -mx-5 px-5 md:mx-0 md:px-0">
            {travels.map((travel) => (
              <div key={travel.id} className="min-w-[300px] md:min-w-[350px] snap-center">
                <TravelCard
                  image={travel.image}
                  title={travel.title}
                  date={travel.date}
                  included={travel.included[0]?.text || 'Diversos inclusos'}
                  icon="check"
                  onViewDetails={() => openModal(travel)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smooth Transition Gradient */}
      <div className="w-full h-24 bg-gradient-to-b from-gray-100 to-gray-50"></div>

      {/* Gallery */}
      <GallerySection />

      {/* Footer */}
      <Footer />

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Modal */}
      <TravelModal isOpen={modalOpen} onClose={closeModal} travel={selectedTravel} />
    </div>
  );
}

