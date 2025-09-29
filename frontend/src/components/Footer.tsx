import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-gray-400 p-8 mt-12">
      <div className="container mx-auto grid md:grid-cols-3 gap-6">
        {/* Address and contact information */}
        <div>
          <h3 className="text-foreground text-lg font-semibold mb-2">Контакты</h3>
          <p>Amsterdam, Netherlands</p>
          <p>Email: info@cryptorecovery.example.com</p>
          <p>Телефон: +31 20 000 0000</p>
        </div>
        {/* Map */}
        <div className="h-48">
          <iframe
            title="Карта"
            src="https://www.openstreetmap.org/export/embed.html?bbox=4.88870,52.37021,4.90999,52.37770&amp;layer=mapnik"
            style={{ border: 0, width: '100%', height: '100%' }}
            allowFullScreen
          ></iframe>
        </div>
        {/* Social links */}
        <div>
          <h3 className="text-foreground text-lg font-semibold mb-2">Мы в сетях</h3>
          <ul>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8 text-sm">
        © {new Date().getFullYear()} Crypto Recovery. Все права защищены.
      </div>
    </footer>
  );
};

export default Footer;