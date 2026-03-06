import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleDownloadResume = () => {
    // Mock resume download
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Roland_Febrian_Resume.pdf'; // customize filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert('Resume download functionality - will be connected to actual file');
  };

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-black ${
        isScrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className='max-w-7xl mx-auto px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16 lg:h-20'>
          {/* Logo */}
          {/* <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className='text-xl lg:text-2xl font-bold tracking-tight text-white hover:opacity-70 transition-opacity'
          >
            RF
          </button> */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className='relative text-2xl lg:text-3xl font-black text-white tracking-[-0.1em] group'
          >
            <span className='relative inline-block'>
              R
              <span
                className='
      absolute left-0 top-0 text-gray-400 opacity-0 group-hover:opacity-70
      -translate-x-[1px] translate-y-[1px] blur-[1px]
      transition-all duration-300
    '
              >
                R
              </span>
            </span>

            <span className='relative inline-block ml-[-0.15em]'>
              F
              <span
                className='
      absolute left-0 top-0 text-gray-300 opacity-0 group-hover:opacity-80
      translate-x-[2px] -translate-y-[1px] blur-[1.5px]
      transition-all duration-500 delay-100
    '
              >
                F
              </span>
            </span>

            {/* Thin white scan line on hover */}
            <span
              className='
    absolute -bottom-1 left-0 right-0 h-[1px] bg-white/70
    scale-x-0 group-hover:scale-x-100 origin-left
    transition-transform duration-800 ease-out
  '
            ></span>
          </button>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center gap-8'>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className='relative text-sm font-medium text-gray-300 hover:text-white transition-colors group'
              >
                {item.label}
                <span className='absolute left-1/2 -translate-x-1/2 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full'></span>
              </button>
            ))}
            <Button
              onClick={handleDownloadResume}
              size='sm'
              className='bg-white text-black hover:bg-gray-200'
            >
              <Download className='w-4 h-4 mr-2' />
              Resume
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className='md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors text-white'
          >
            {isMobileMenuOpen ? (
              <X className='w-6 h-6' />
            ) : (
              <Menu className='w-6 h-6' />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className='md:hidden bg-black border-t border-gray-800'>
          <div className='px-6 py-4 space-y-3'>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className='block w-full text-left py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors'
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={handleDownloadResume}
              className='w-full bg-white text-black hover:bg-gray-200'
            >
              <Download className='w-4 h-4 mr-2' />
              Download Resume
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
