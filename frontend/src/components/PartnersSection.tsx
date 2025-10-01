import React from 'react';

const partners = [
  { name: 'Blockchain Association' },
  { name: 'Financial Safety Alliance' },
  { name: 'CyberSecurity Europe' },
];

const PartnersSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-900 text-foreground border-t border-gray-800">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-6 text-primary font-display">
          Our Partners
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="px-6 py-4 border border-gray-700 rounded-lg hover:border-primary transition-colors text-gray-300"
            >
              {partner.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;