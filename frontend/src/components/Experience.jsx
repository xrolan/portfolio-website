import React from 'react';
import { Briefcase } from 'lucide-react';
import { experience } from '../mock';

const Experience = () => {
  return (
    <section id="experience" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Work Experience</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My professional journey across high-tech, consulting, and software industries
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block"></div>

            <div className="space-y-12">
              {experience.map((job, index) => (
                <div key={job.id} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-8 transform -translate-x-1/2 hidden md:block">
                    <div className="w-4 h-4 bg-black rounded-full border-4 border-white shadow"></div>
                  </div>

                  {/* Content */}
                  <div className="md:ml-20 bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-black rounded-lg">
                        <Briefcase className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-1">{job.role}</h3>
                        <p className="text-lg text-gray-700 mb-1">{job.company}</p>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                          <span>{job.duration}</span>
                          <span>•</span>
                          <span>{job.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 ml-4">
                      {job.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-600">
                          <span className="text-black mt-1">▪</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;