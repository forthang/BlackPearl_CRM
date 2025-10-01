import React from 'react';

interface Testimonial {
  author: string;
  role: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    author: 'Irina K.',
    role: 'Client',
    quote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis impedit soluta quas, ad deleniti pariatur odit doloremque aliquam modi placeat fuga autem officia totam provident, deserunt molestiae, aperiam nihil? Aspernatur.',
  },
    {
    author: 'Irina K.',
    role: 'Client',
    quote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis impedit soluta quas, ad deleniti pariatur odit doloremque aliquam modi placeat fuga autem officia totam provident, deserunt molestiae, aperiam nihil? Aspernatur.',
  },
    {
    author: 'Irina K.',
    role: 'Client',
    quote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis impedit soluta quas, ad deleniti pariatur odit doloremque aliquam modi placeat fuga autem officia totam provident, deserunt molestiae, aperiam nihil? Aspernatur.',
  },
    {
    author: 'Irina K.',
    role: 'Client',
    quote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis impedit soluta quas, ad deleniti pariatur odit doloremque aliquam modi placeat fuga autem officia totam provident, deserunt molestiae, aperiam nihil? Aspernatur.',
  },
    {
    author: 'Irina K.',
    role: 'Client',
    quote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis impedit soluta quas, ad deleniti pariatur odit doloremque aliquam modi placeat fuga autem officia totam provident, deserunt molestiae, aperiam nihil? Aspernatur.',
  },
    {
    author: 'Irina K.',
    role: 'Client',
    quote:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis impedit soluta quas, ad deleniti pariatur odit doloremque aliquam modi placeat fuga autem officia totam provident, deserunt molestiae, aperiam nihil? Aspernatur.',
  }
];

const Testimonials: React.FC = () => {
  return (
    <div className="container mx-auto py-16 px-4 text-foreground">
      <h1 className="text-3xl font-semibold mb-6 text-primary font-display">
        Testimonials
      </h1>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((item, idx) => (
          <div
            key={idx}
            className="bg-gray-900 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between"
          >
            <p className="italic text-gray-300 mb-4">“{item.quote}”</p>
            <div>
              <p className="text-primary font-medium">{item.author}</p>
              <p className="text-gray-500 text-sm">{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;