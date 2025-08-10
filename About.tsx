import React from 'react';
import { Code, Database, Palette } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-blue-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Hello! I'm <span className="text-blue-400 font-semibold">Tharshika E</span>, a passionate technologist 
              with over 3 months of hands-on experience in the exciting world of data science and artificial intelligence.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              My journey began with a curiosity about how data can tell stories and drive decision-making. 
              Today, I specialize in creating intelligent solutions that bridge the gap between complex data 
              and actionable insights, while ensuring exceptional user experiences.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              What makes me unique is my multidisciplinary approach - combining technical expertise in 
              AI/ML with a keen eye for design and user experience. I believe that the best solutions 
              are not just functional, but also intuitive and beautiful.
            </p>

            <div className="flex flex-wrap gap-4 pt-6">
              <div className="flex items-center gap-2 bg-blue-600/20 px-4 py-2 rounded-full">
                <Database className="text-blue-400" size={20} />
                <span className="text-white">3+ Months Experience</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-600/20 px-4 py-2 rounded-full">
                <Code className="text-purple-400" size={20} />
                <span className="text-white">5+ Projects Completed</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <Database className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Data Science</h3>
                    <p className="text-gray-400">Extracting insights from complex datasets</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-purple-600 p-3 rounded-lg">
                    <Code className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">AI/ML Development</h3>
                    <p className="text-gray-400">Building intelligent algorithms and models</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-teal-600 p-3 rounded-lg">
                    <Palette className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">UI/UX Design</h3>
                    <p className="text-gray-400">Creating intuitive user experiences</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;