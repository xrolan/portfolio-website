import React from 'react';
import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import { socialLinks } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const getIcon = (iconName) => {
    const icons = {
      github: Github,
      linkedin: Linkedin,
      twitter: Twitter,
      instagram: Instagram
    };
    return icons[iconName];
  };

  return (
    <footer className='bg-white border-t border-gray-200 py-12'>
      <div className='max-w-7xl mx-auto px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
          {/* Left: Copyright */}
          <div className='text-sm text-gray-500'>
            © {currentYear} Roland Febrian. All rights reserved.
          </div>

          {/* Center: Social Links */}
          <div className='flex gap-6'>
            {socialLinks
              .filter((s) => s.icon !== 'mail')
              .map((social) => {
                const Icon = getIcon(social.icon);
                return Icon ? (
                  <a
                    key={social.name}
                    href={social.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-gray-400 hover:text-black transition-colors'
                    aria-label={social.name}
                  >
                    <Icon className='w-5 h-5' />
                  </a>
                ) : null;
              })}
          </div>

          {/* Right: Navigation */}
          <div className='flex gap-6 text-sm'>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className='text-gray-500 hover:text-black transition-colors'
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;