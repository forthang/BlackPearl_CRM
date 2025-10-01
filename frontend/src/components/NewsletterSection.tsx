import React, { useState } from 'react';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Тут может быть интеграция с сервисом рассылок.
    setMessage('Спасибо за подписку!');
    setEmail('');
  };

  return (
    <section className="py-16 bg-gray-900 text-foreground border-t border-gray-800">
      <div className="container mx-auto max-w-xl text-center">
        <h2 className="text-2xl font-semibold mb-4 text-primary font-display">
          Subscribe to news & offers
        </h2>
        <p className="text-gray-400 mb-6">
          Receive useful materials and special offers first.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-md focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-background py-3 px-6 rounded-md transition-colors"
          >
            Subscribe
          </button>
        </form>
        {message && <p className="text-green-500 mt-4">{message}</p>}
      </div>
    </section>
  );
};

export default NewsletterSection;