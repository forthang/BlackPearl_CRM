import React from 'react';
import team1 from '../assets/team1.png';
import team2 from '../assets/team2.png';
import team3 from '../assets/team3.png';

interface Member {
  name: string;
  role: string;
  description: string;
  photo: string;
}

const members: Member[] = [
  {
    name: 'Алексей Смирнов',
    role: 'Юрист по финансовому праву',
    description:
      'Более 10 лет помогает клиентам в вопросах возврата средств и решения споров с финансовыми организациями.',
    photo: team1,
  },
  {
    name: 'Екатерина Иванова',
    role: 'Специалист по кибербезопасности',
    description:
      'Отвечает за техническую сторону расследований, включая анализ транзакций и взаимодействие с биржами.',
    photo: team2,
  },
  {
    name: 'Михаил Кузнецов',
    role: 'Юрист по международному праву',
    description:
      'Консультирует по вопросам юрисдикции и законодательства разных стран, помогает строить стратегию возврата.',
    photo: team3,
  },
];

const Team: React.FC = () => {
  return (
    <div className="container mx-auto py-16 px-4 text-foreground">
      <h1 className="text-3xl font-semibold mb-6 text-primary">Наша команда</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {members.map((member) => (
          <div
            key={member.name}
            className="bg-gray-900 p-6 rounded-lg hover:shadow-lg transition-shadow flex flex-col items-center text-center"
          >
            <img
              src={member.photo}
              alt={member.name}
              className="w-32 h-32 rounded-full mb-4 object-cover border-2 border-primary"
            />
            <h3 className="text-xl font-medium text-foreground mb-1">{member.name}</h3>
            <p className="text-primary text-sm mb-2">{member.role}</p>
            <p className="text-gray-400 text-sm">{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;