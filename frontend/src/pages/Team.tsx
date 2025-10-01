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
    name: 'Alexey Smirnov',
    role: 'Financial Law Attorney',
    description:
      'For over 10 years Alexey has been helping clients recover funds and resolve disputes with financial institutions.',
    photo: team1,
  },
   {
    name: 'Alexey Smirnov',
    role: 'Financial Law Attorney',
    description:
      'For over 10 years Alexey has been helping clients recover funds and resolve disputes with financial institutions.',
    photo: team1,
  },
    {
    name: 'Alexey Smirnov',
    role: 'Financial Law Attorney',
    description:
      'For over 10 years Alexey has been helping clients recover funds and resolve disputes with financial institutions.',
    photo: team1,
  }
];

const Team: React.FC = () => {
  return (
    <div className="container mx-auto py-16 px-4 text-foreground">
      <h1 className="text-3xl font-semibold mb-6 text-primary font-display">Our Team</h1>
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