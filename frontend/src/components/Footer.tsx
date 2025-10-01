import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-gray-400 p-8 mt-12">
      <div className="container mx-auto grid md:grid-cols-4 gap-8">
        {/* Quick Links */}
        <div>
          <h3 className="text-foreground text-lg font-semibold mb-3">Navigation</h3>
          <ul className="space-y-1 text-gray-400 text-sm">
            <li>
              <a href="/" className="hover:text-primary">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-primary">
                About
              </a>
            </li>
            <li>
              <a href="/team" className="hover:text-primary">
                Team
              </a>
            </li>
            <li>
              <a href="/services" className="hover:text-primary">
                Services
              </a>
            </li>
            <li>
              <a href="/testimonials" className="hover:text-primary">
                Testimonials
              </a>
            </li>
          </ul>
        </div>
        {/* Address and contact information */}
        <div>
          <h3 className="text-foreground text-lg font-semibold mb-3">Contact</h3>
          <p>Amsterdam, Netherlands</p>
          <p>info@cryptorecovery.example.com</p>
          <p>+31 20 000 0000</p>
        </div>
        {/* Map */}
        <div className="h-48">
          <iframe
            title="Map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=4.88870,52.37021,4.90999,52.37770&amp;layer=mapnik"
            style={{ border: 0, width: '100%', height: '100%' }}
            allowFullScreen
          ></iframe>
        </div>
        {/* Social links */}
        <div>
          <h3 className="text-foreground text-lg font-semibold mb-3">Follow us</h3>
          <ul className="space-y-1 text-gray-400 text-sm">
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
            <li>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8 text-sm">
        © {new Date().getFullYear()} Crypto Justice. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;