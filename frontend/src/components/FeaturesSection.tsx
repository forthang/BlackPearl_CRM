import React from 'react';

interface Feature {
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    title: 'Experienced',
    description:
      'Decades of combined experience in crypto fraud investigations and fund recovery give us the expertise to handle your case.',
  },
  {
    title: 'Here for you',
    description:
      'We guide you at every stage — from initial consultation to full recovery — and keep you informed throughout the process.',
  },
  {
    title: 'Effective',
    description:
      'Our proven legal strategies and technical tools resolve even the most complex cases and get results.',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-16 bg-background text-foreground">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-display font-semibold mb-10 text-primary">
          Our Advantages
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-gray-900 p-6 rounded-lg hover:shadow-lg transition-shadow h-full flex flex-col items-center text-center"
            >
              <h3 className="text-xl font-semibold mb-3 text-primary font-display">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;