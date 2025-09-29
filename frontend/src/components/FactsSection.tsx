import React, { useEffect, useRef, useState } from 'react';

interface Fact {
  label: string;
  value: number;
}

const facts: Fact[] = [
  { label: 'дел выиграно', value: 350 },
  { label: 'лет опыта', value: 10 },
  { label: 'клиентов доверили нам', value: 1200 },
];

const FactsSection: React.FC = () => {
  const [counts, setCounts] = useState<number[]>(facts.map(() => 0));
  const refs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const options = {
      threshold: 0.5,
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.getAttribute('data-index'));
          const endValue = facts[index].value;
          const duration = 1000;
          const start = performance.now();
          const animate = (time: number) => {
            const progress = Math.min((time - start) / duration, 1);
            setCounts((prev) => {
              const newCounts = [...prev];
              newCounts[index] = Math.floor(endValue * progress);
              return newCounts;
            });
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    refs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="py-16 bg-background text-foreground">
      <div className="container mx-auto grid md:grid-cols-3 gap-8 text-center">
        {facts.map((fact, i) => (
          <div
            key={i}
            data-index={i}
            ref={(el) => {
              if (el) refs.current[i] = el;
            }}
            className="p-4"
          >
            <p className="text-4xl font-bold text-primary mb-2">
              {counts[i]}
            </p>
            <p className="uppercase tracking-wide text-sm text-gray-400">
              {fact.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FactsSection;