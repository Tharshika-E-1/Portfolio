import React from 'react';
import { Code, Database, Brain, Palette, BarChart3, Cpu } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: <Brain className="text-blue-400" size={32} />,
      title: "Machine Learning",
      skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Keras"],
      percentage: 85
    },
    {
      icon: <Database className="text-green-400" size={32} />,
      title: "Data Science",
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
      percentage: 90
    },
    {
      icon: <BarChart3 className="text-purple-400" size={32} />,
      title: "Data Analysis",
      skills: ["SQL", "Excel", "Power BI", "Tableau", "Statistics"],
      percentage: 80
    },
    {
      icon: <Code className="text-yellow-400" size={32} />,
      title: "Programming",
      skills: ["Python", "R", "JavaScript", "HTML/CSS", "Git"],
      percentage: 85
    },
    {
      icon: <Palette className="text-pink-400" size={32} />,
      title: "UI/UX Design",
      skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Research"],
      percentage: 75
    },
    {
      icon: <Cpu className="text-teal-400" size={32} />,
      title: "Deep Learning",
      skills: ["Neural Networks", "CNN", "RNN", "LSTM", "Computer Vision"],
      percentage: 70
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="text-blue-400">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-slate-700/50 to-slate-600/50 p-6 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-blue-400/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-slate-600/50 p-3 rounded-lg group-hover:bg-slate-500/50 transition-colors duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              <div className="space-y-3 mb-6">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="text-gray-300 bg-slate-700/30 px-3 py-2 rounded-lg text-sm"
                  >
                    {skill}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Proficiency</span>
                  <span className="text-sm text-blue-400 font-semibold">{category.percentage}%</span>
                </div>
                <div className="w-full bg-slate-600/50 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-400 to-purple-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${category.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;