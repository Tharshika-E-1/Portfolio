import React from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Customer Churn Prediction System",
      description: "Built an ML model using Random Forest and XGBoost to predict customer churn with 92% accuracy. Implemented data preprocessing, feature engineering, and model evaluation techniques.",
      image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
      github: "#",
      demo: "#",
      category: "Machine Learning"
    },
    {
      title: "Sales Dashboard Analytics",
      description: "Created an interactive Power BI dashboard analyzing sales performance across multiple regions. Integrated real-time data visualization with automated reporting features.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Power BI", "SQL", "DAX", "Excel"],
      github: "#",
      demo: "#",
      category: "Data Analytics"
    },
    {
      title: "Image Classification Web App",
      description: "Developed a CNN-based image classifier using TensorFlow and deployed it as a Flask web application. Achieved 95% accuracy on custom dataset with 10,000+ images.",
      image: "https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["TensorFlow", "Flask", "OpenCV", "JavaScript"],
      github: "#",
      demo: "#",
      category: "Deep Learning"
    },
    {
      title: "E-commerce UX Research Platform",
      description: "Designed and prototyped a user research platform for e-commerce analytics. Conducted user interviews, created wireframes, and delivered high-fidelity mockups.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Figma", "User Research", "Prototyping", "Analytics"],
      github: "#",
      demo: "#",
      category: "UI/UX Design"
    },
    {
      title: "Stock Market Prediction Bot",
      description: "Created an LSTM neural network to predict stock prices with sentiment analysis integration. Deployed as a Telegram bot with real-time market data feeds.",
      image: "https://images.pexels.com/photos/590045/pexels-photo-590045.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["PyTorch", "LSTM", "Telegram API", "Alpha Vantage"],
      github: "#",
      demo: "#",
      category: "AI/ML"
    },
    {
      title: "Healthcare Data Visualization",
      description: "Built comprehensive dashboards for healthcare metrics analysis using Tableau. Integrated multiple data sources to provide insights on patient care efficiency.",
      image: "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Tableau", "SQL Server", "Python", "Healthcare APIs"],
      github: "#",
      demo: "#",
      category: "Data Science"
    }
  ];

  const categories = ["All", "Machine Learning", "Data Analytics", "Deep Learning", "UI/UX Design", "AI/ML", "Data Science"];
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured <span className="text-green-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Showcasing innovative solutions across data science, AI/ML, and design
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-green-400 to-blue-600 text-white'
                  : 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-green-400/30 transition-all duration-500 hover:transform hover:scale-105 hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Overlay buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <a
                    href={project.demo}
                    className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-colors duration-300"
                  >
                    <Eye className="text-white" size={20} />
                  </a>
                  <a
                    href={project.github}
                    className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-colors duration-300"
                  >
                    <Github className="text-white" size={20} />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-green-400 bg-green-400/20 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs bg-slate-600/50 text-gray-300 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.demo}
                    className="flex-1 bg-gradient-to-r from-green-400 to-blue-600 text-white text-center py-2 rounded-lg hover:from-green-500 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                  <a
                    href={project.github}
                    className="bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-600 transition-colors duration-300 flex items-center justify-center"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;