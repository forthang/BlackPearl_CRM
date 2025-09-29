import React from 'react';
import FactsSection from '../components/FactsSection';
import ContactForm from '../components/ContactForm';
import PartnersSection from '../components/PartnersSection';
import heroImage from '../assets/hero.png';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="h-screen flex flex-col justify-center items-center text-center text-foreground"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="bg-black bg-opacity-50 p-8 rounded-md">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Восстановление ваших средств
          </h1>
          <p className="text-lg md:text-2xl text-gray-300">
            Профессиональная юридическая помощь при мошенничестве на криптобиржах
          </p>
        </div>
      </section>

      {/* Facts */}
      <FactsSection />

      {/* Contact Form */}
      <ContactForm />

      {/* Partners */}
      <PartnersSection />
    </div>
  );
};

export default Home;