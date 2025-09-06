import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, BookOpen } from 'lucide-react';

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <section id="about" className="py-20 bg-white/5 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Discover my journey in AI and Data Science
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Biography */}
          <motion.div
            {...fadeInUp}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-white mb-4">My Story</h3>
            <p className="text-white/80 leading-relaxed">
              I'm a passionate AI and Data Science student with a deep fascination for machine learning, 
              artificial intelligence, and data-driven solutions. My journey began with curiosity about 
              how data can tell stories and solve real-world problems.
            </p>
            <p className="text-white/80 leading-relaxed">
              Through hands-on projects and continuous learning, I've developed expertise in various 
              programming languages, machine learning frameworks, and data analysis tools. I believe 
              in the power of technology to create positive impact and drive innovation.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img  
              className="rounded-2xl shadow-2xl w-full h-80 object-cover glow-effect"
              alt="Student working on AI and Data Science projects"
             src="https://images.unsplash.com/photo-1665667332739-d33305807f07" />
          </motion.div>
        </div>

        {/* Education & Goals */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: GraduationCap,
              title: "Education",
              description: "Currently pursuing a degree in AI & Data Science, focusing on machine learning algorithms and statistical analysis."
            },
            {
              icon: Target,
              title: "Career Goals",
              description: "Aspiring to become a leading AI researcher and contribute to breakthrough innovations in artificial intelligence."
            },
            {
              icon: BookOpen,
              title: "Learning Philosophy",
              description: "Committed to continuous learning and staying updated with the latest trends in AI, ML, and data science."
            }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-effect rounded-xl p-6 text-center hover-lift"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">{item.title}</h4>
              <p className="text-white/70 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;