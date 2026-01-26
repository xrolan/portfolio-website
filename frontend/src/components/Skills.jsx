import React from 'react';
import { Badge } from './ui/badge';
import { skills } from '../mock';

const Skills = () => {
  const skillCategories = [
    { title: 'Frontend Development', skills: skills.frontend },
    { title: 'Backend Development', skills: skills.backend },
    { title: 'AI & Machine Learning', skills: skills.aiml },
    { title: 'Data Science', skills: skills.dataScience },
    { title: 'Tools & Platforms', skills: skills.tools }
  ];

  return (
    <section id="skills" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit spanning full-stack development, AI/ML, and data science
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="px-3 py-1 text-sm bg-gray-100 text-gray-800 hover:bg-gray-900 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;