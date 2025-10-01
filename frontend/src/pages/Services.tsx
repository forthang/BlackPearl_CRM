import React from 'react';

interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  {
    title: 'Case Analysis & Assessment',
    description:
     ' Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque illum optio praesentium temporibus, enim accusantium architecto, tempora alias repellendus excepturi molestias ullam delectus, fugit quidem provident perspiciatis consectetur non reiciendis.',
  },
   {
    title: 'Case Analysis & Assessment',
    description:
     ' Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque illum optio praesentium temporibus, enim accusantium architecto, tempora alias repellendus excepturi molestias ullam delectus, fugit quidem provident perspiciatis consectetur non reiciendis.',
  },
   {
    title: 'Case Analysis & Assessment',
    description:
     ' Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque illum optio praesentium temporibus, enim accusantium architecto, tempora alias repellendus excepturi molestias ullam delectus, fugit quidem provident perspiciatis consectetur non reiciendis.',
  },
   {
    title: 'Case Analysis & Assessment',
    description:
     ' Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque illum optio praesentium temporibus, enim accusantium architecto, tempora alias repellendus excepturi molestias ullam delectus, fugit quidem provident perspiciatis consectetur non reiciendis.',
  },
   {
    title: 'Case Analysis & Assessment',
    description:
     ' Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque illum optio praesentium temporibus, enim accusantium architecto, tempora alias repellendus excepturi molestias ullam delectus, fugit quidem provident perspiciatis consectetur non reiciendis.',
  },
   {
    title: 'Case Analysis & Assessment',
    description:
     ' Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque illum optio praesentium temporibus, enim accusantium architecto, tempora alias repellendus excepturi molestias ullam delectus, fugit quidem provident perspiciatis consectetur non reiciendis.',
  }
];

const Services: React.FC = () => {
  return (
    <div className="container mx-auto py-16 px-4 text-foreground">
      <h1 className="text-3xl font-semibold mb-6 text-primary font-display">Our Services</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-gray-900 p-6 rounded-lg hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-primary mb-2">
              {service.title}
            </h3>
            <p className="text-gray-400 text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;