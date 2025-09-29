import React from 'react';

interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  {
    title: 'Анализ и оценка дела',
    description:
      'Мы изучаем вашу ситуацию, оцениваем перспективы возврата средств и формируем стратегию защиты.',
  },
  {
    title: 'Переговоры с биржами',
    description:
      'Ведём переговоры с криптовалютными платформами и брокерами для досудебного урегулирования спора.',
  },
  {
    title: 'Сбор доказательств',
    description:
      'Проводим технический и юридический анализ транзакций, собираем информацию для обоснования претензий.',
  },
  {
    title: 'Юридическое сопровождение',
    description:
      'Представляем ваши интересы в судах и правоохранительных органах в различных юрисдикциях.',
  },
  {
    title: 'Консультации и поддержка',
    description:
      'Предоставляем консультации по безопасности, помогаем предотвращать мошенничество и защищать ваши активы.',
  },
];

const Services: React.FC = () => {
  return (
    <div className="container mx-auto py-16 px-4 text-foreground">
      <h1 className="text-3xl font-semibold mb-6 text-primary">Наши услуги</h1>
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