import React, { useState } from 'react';

interface FormData {
  full_name: string;
  email: string;
  phone: string;
  country: string;
  amount_lost: string;
  description: string;
}

const initialData: FormData = {
  full_name: '',
  email: '',
  phone: '',
  country: '',
  amount_lost: '',
  description: '',
};

const ContactForm: React.FC = () => {
  const [data, setData] = useState<FormData>(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    // basic client‑side validation
    if (!data.full_name.trim()) {
      setError('Пожалуйста, укажите ваше имя');
      return false;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      setError('Некорректный email');
      return false;
    }
    if (data.amount_lost && isNaN(Number(data.amount_lost))) {
      setError('Сумма должна быть числом');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE || 'http://localhost:8000'}/api/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            full_name: data.full_name,
            email: data.email,
            phone: data.phone || undefined,
            country: data.country || undefined,
            amount_lost: data.amount_lost ? Number(data.amount_lost) : undefined,
            description: data.description || undefined,
          }),
        }
      );
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.detail || 'Ошибка сервера');
      }
      setSuccess('Заявка успешно отправлена! Мы свяжемся с вами скоро.');
      setData(initialData);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Произошла неизвестная ошибка');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 bg-background text-foreground">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold mb-6 text-primary text-center">
          Оставить заявку
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <input
            type="text"
            name="full_name"
            placeholder="Ваше имя *"
            value={data.full_name}
            onChange={handleChange}
            className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:border-primary focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email *"
            value={data.email}
            onChange={handleChange}
            className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:border-primary focus:outline-none"
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Телефон"
            value={data.phone}
            onChange={handleChange}
            className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:border-primary focus:outline-none"
          />
          <input
            type="text"
            name="country"
            placeholder="Страна"
            value={data.country}
            onChange={handleChange}
            className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:border-primary focus:outline-none"
          />
          <input
            type="number"
            name="amount_lost"
            placeholder="Сумма потерянных средств (в USD)"
            value={data.amount_lost}
            onChange={handleChange}
            className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:border-primary focus:outline-none"
            min="0"
            step="0.01"
          />
          <textarea
            name="description"
            placeholder="Опишите ситуацию"
            value={data.description}
            onChange={handleChange}
            className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:border-primary focus:outline-none h-32 resize-y"
          ></textarea>
          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}
          {success && (
            <p className="text-green-500 text-sm">
              {success}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="bg-primary hover:bg-primary-dark text-background py-3 px-4 rounded-md transition-colors disabled:opacity-50"
          >
            {submitting ? 'Отправка...' : 'Отправить'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;