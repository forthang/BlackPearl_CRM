import React from 'react';
import ContactForm from '../components/ContactForm';
import PartnersSection from '../components/PartnersSection';
import FeaturesSection from '../components/FeaturesSection';
import NewsletterSection from '../components/NewsletterSection';
import heroVideo from '../assets/hero_video.mp4';
import heroImage from '../assets/hero.png';
import heroScales from '../assets/scales.png';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-foreground overflow-hidden"        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        {/* Content */}
<div className="relative z-10 p-8 max-w-5xl w-full px-4">
  <div className="flex flex-col md:flex-row items-center md:items-start justify-between">
    <div className="flex-1 md:mr-8 text-left md:text-left">
      <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 text-primary">
        Receive JUSTICE with no HASSLE
      </h1>
      <p className="text-lg md:text-2xl text-gray-300 mb-6">
        Recover your funds with our experienced legal team — we fight crypto fraud so you don’t have to.
      </p>
      <a
        href="#contact"
        className="inline-block bg-primary hover:bg-primary-dark text-background py-3 px-6 rounded-md transition-colors font-medium"
      >
        Start Now
      </a>
    </div>
    <img
      src={heroScales}
      alt="Scales of Justice"
      className="mt-5 md:mt-0 sway pl-10 "
      style={{ width: '30% ', scale:'140%'}}
    />
  </div>
</div>
      </section>

      {/* Features */}
      <FeaturesSection />

      {/* Call to Action Section */}
      <section className="py-16 bg-gray-900 text-foreground text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl font-display font-semibold mb-4 text-primary">
            Achieve the justice you deserve today
          </h2>
          <p className="text-gray-400 mb-6">
            Complete the form below and our specialists will reach out for a free consultation.
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary hover:bg-primary-dark text-background py-3 px-6 rounded-md transition-colors font-medium"
          >
            Get Consultation
          </a>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Partners */}
      <PartnersSection />

      {/* Newsletter */}
      <NewsletterSection />
    </div>
  );
};

export default Home;