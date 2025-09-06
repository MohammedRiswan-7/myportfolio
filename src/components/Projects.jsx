import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Projects = () => {
  const projects = [
    {
      title: "Askify Chatbot",
      description: "An intelligent conversational AI chatbot built with natural language processing capabilities. Features include context understanding, multi-turn conversations, and integration with various APIs.",
      image: "Advanced AI chatbot interface with conversation bubbles and modern UI design",
      technologies: ["Python", "NLP", "TensorFlow", "Flask"],
      category: "AI/ML"
    },
    {
      title: "GhatQuest Travel Platform",
      description: "A comprehensive travel planning platform that uses machine learning to recommend personalized travel experiences based on user preferences and historical data.",
      image: "Modern travel platform interface showing destination recommendations and trip planning features",
      technologies: ["React", "Python", "Machine Learning", "MongoDB"],
      category: "Web Development"
    },
    {
      title: "Predictive Analytics Dashboard",
      description: "A real-time analytics dashboard that provides predictive insights for business decision-making using advanced statistical models and data visualization.",
      image: "Professional analytics dashboard with charts, graphs, and data visualizations",
      technologies: ["Python", "Pandas", "Plotly", "Streamlit"],
      category: "Data Science"
    },
    {
      title: "Computer Vision Object Detection",
      description: "An object detection system using deep learning models to identify and classify objects in real-time video streams with high accuracy.",
      image: "Computer vision system detecting and labeling objects in a real-time video feed",
      technologies: ["Python", "OpenCV", "YOLO", "PyTorch"],
      category: "Computer Vision"
    },
    {
      title: "Sentiment Analysis Tool",
      description: "A comprehensive sentiment analysis application that processes social media data to understand public opinion and emotional trends.",
      image: "Sentiment analysis interface showing emotion detection and trend analysis charts",
      technologies: ["Python", "NLTK", "Scikit-learn", "Twitter API"],
      category: "NLP"
    },
    {
      title: "Recommendation Engine",
      description: "A sophisticated recommendation system that uses collaborative filtering and content-based algorithms to provide personalized suggestions.",
      image: "Recommendation system interface displaying personalized content suggestions",
      technologies: ["Python", "Surprise", "Pandas", "Flask"],
      category: "Machine Learning"
    }
  ];

  const handleProjectAction = (action, projectTitle) => {
    toast({
      title: `🚧 ${action}`,
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <section id="projects" className="py-20 bg-white/5 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Explore my latest work in AI, machine learning, and data science
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-effect rounded-xl overflow-hidden hover-lift group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img  
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  alt={`${project.title} project screenshot`}
                 src="https://images.unsplash.com/photo-1572177812156-58036aae439c" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-white/10 text-white px-2 py-1 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleProjectAction('Live Demo', project.title)}
                    className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Demo
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleProjectAction('GitHub', project.title)}
                    className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleProjectAction('Details', project.title)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;