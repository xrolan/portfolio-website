import React, { useState, useEffect } from 'react';
import { ArrowDown, Github, Linkedin, Twitter, Mail, Instagram } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo, socialLinks } from '../mock';

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getIcon = (iconName) => {
    const icons = {
      github: Github,
      linkedin: Linkedin,
      twitter: Twitter,
      instagram: Instagram,
      mail: Mail
    };
    return icons[iconName] || Mail;
  };

  return (
    <section className='min-h-screen flex items-center justify-center relative bg-white pt-20'>
      <div className='max-w-7xl mx-auto px-6 lg:px-8 py-20'>
        <div className='flex flex-col items-center text-center'>
          {/* Animated geometric element */}
          <div className='mb-12 relative'>
            <div
              className='w-32 h-32 border-2 border-black/10 rounded-full animate-spin-slow'
              style={{ animationDuration: '22s' }}
            >
              <svg viewBox='0 0 100 100' className='w-full h-full'>
                <defs>
                  <clipPath id='circleClip'>
                    <circle cx='50' cy='50' r='50' />
                  </clipPath>
                </defs>

                <image
                  href='/image/profileImage1.png'
                  width='100'
                  height='100'
                  preserveAspectRatio='xMidYMid slice'
                  clipPath='url(#circleClip)'
                />
              </svg>
            </div>

            <div
              className='absolute top-1/2 left-1/2 
             -translate-x-1/2 -translate-y-1/2 
             w-24 h-24 border-2 border-black/20 
             rounded-full animate-spin-slow 
             overflow-hidden'
              style={{
                animationDuration: '17s',
                animationDirection: 'reverse',
              }}
            >
              <img
                src='/image/profileImage2.png'
                alt='Profile'
                className='w-full h-full object-cover'
              />
            </div>
          </div>

          {/* Name and role */}
          <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900'>
            {personalInfo.name}
          </h1>

          <div className='h-16 mb-6'>
            <p className='text-2xl sm:text-3xl lg:text-4xl text-gray-600 font-light transition-opacity duration-500'>
              {personalInfo.roles[currentRoleIndex]}
            </p>
          </div>

          <p className='text-lg sm:text-xl text-gray-500 max-w-2xl mb-12 leading-relaxed'>
            {personalInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className='flex flex-col sm:flex-row gap-4 mb-16'>
            <Button
              onClick={scrollToProjects}
              size='lg'
              className='bg-black text-white hover:bg-gray-800 px-8 py-6 text-base'
            >
              View My Work
            </Button>
            <Button
              onClick={() =>
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              size='lg'
              variant='outline'
              className='border-black text-black hover:bg-black hover:text-white px-8 py-6 text-base'
            >
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className='flex gap-6'>
            {socialLinks.map((social) => {
              const Icon = getIcon(social.icon);
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='p-3 border border-gray-300 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-300 hover:-translate-y-1'
                  aria-label={social.name}
                >
                  <Icon className='w-5 h-5' />
                </a>
              );
            })}
          </div>

          {/* Scroll indicator */}
          <div className='absolute bottom-8 -translate-x-1/2 animate-bounce flex items-center'>
            <ArrowDown className='w-6 h-6 text-gray-400' />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;