import React from 'react';
import { personalInfo } from '../mock';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: personalInfo.yearsExperience },
    { label: 'Projects Completed', value: personalInfo.projectsCompleted },
    { label: 'Technologies', value: personalInfo.techMastered },
  ];

  return (
    <section id='about' className='py-20 lg:py-32 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-6 lg:px-8'>
        <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
          {/* Left: Image/Graphic */}
          <div className='relative w-full h-full rounded-2xl overflow-hidden justify-center mx-auto'>
            <svg
              viewBox='0 0 500 500'
              className='w-full h-full'
              preserveAspectRatio='xMidYMid slice'
            >
              <image
                href='/image/profileImage2.png'
                width='500'
                height='500'
                preserveAspectRatio='xMidYMid slice'
              />
            </svg>

            {/* <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-6xl font-bold text-gray-800">
                    {personalInfo.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
            </div> */}
          </div>

          {/* Right: Content */}
          <div>
            <h2 className='text-4xl lg:text-5xl font-bold mb-6'>About Me</h2>
            <p className='text-lg text-gray-600 leading-relaxed mb-8'>
              {personalInfo.bio}
            </p>

            {/* Stats */}
            <div className='grid grid-cols-3 gap-6 pt-8 border-t border-gray-200'>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className='text-3xl font-bold mb-2'>{stat.value}</div>
                  <div className='text-sm text-gray-500'>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
