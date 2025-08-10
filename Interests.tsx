import React from 'react';
import { Brain, Database, Palette, Code, TrendingUp, Zap } from 'lucide-react';

const Interests: React.FC = () => {
  const interests = [
    {
      icon: <Database className="text-blue-400" size={40} />,
      title: "Data Science",
      description: "Exploring patterns and insights hidden within complex datasets to drive informed decision-making.",
      color: "from-blue-600/20 to-blue-400/20"
    },
    {
      icon: <Brain className="text-purple-400" size={40} />,
      title: "Artificial Intelligence & Machine Learning",
      description: "Developing intelligent systems that can learn, adapt, and solve complex real-world problems.",
      color: "from-purple-600/20 to-purple-400/20"
    },
    {
      icon: <Palette className="text-pink-400" size={40} />,
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful user experiences that bridge the gap between humans and technology.",
      color: "from-pink-600/20 to-pink-400/20"
    },
    {
      icon: <TrendingUp className="text-green-400" size={40} />,
      title: "Predictive Analytics",
      description: "Using statistical models and machine learning to forecast trends and future outcomes.",
      color: "from-green-600/20 to-green-400/20"
    },
    {
      icon: <Code className="text-yellow-400" size={40} />,
      title: "Algorithm Development",
      description: "Crafting efficient algorithms that power intelligent applications and data processing systems.",
      color: "from-yellow-600/20 to-yellow-400/20"
    },
    {
      icon: <Zap className="text-teal-400" size={40} />,
      title: "Innovation & Technology",
      description: "Staying at the forefront of emerging technologies and finding creative solutions to complex challenges.",
      color: "from-teal-600/20 to-teal-400/20"
    }
  ];

  return (
    <section id="interests" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="text-purple-400">Interests</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Passionate about the intersection of technology, data, and human experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {interests.map((interest, index) => (
            <div
              key={index}
              className="group relative overflow-hidden bg-gradient-to-br from-slate-700/40 to-slate-600/40 p-6 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-purple-400/30 transition-all duration-500 hover:transform hover:scale-105 hover:-translate-y-2"
            >
              {/* Background gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${interest.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center w-16 h-16 bg-slate-600/50 rounded-xl mb-6 group-hover:bg-slate-500/50 transition-all duration-300">
                  {interest.icon}
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-white transition-colors duration-300">
                  {interest.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {interest.description}
                </p>

                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gradient-to-br group-hover:from-purple-400/50 group-hover:to-pink-400/50 transition-all duration-500"></div>
              </div>

              {/* Floating particles effect */}
              <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-purple-400 rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;