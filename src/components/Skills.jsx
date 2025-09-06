import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'Python', tagline: 'Data Science & ML', proficiency: 90 },
    { name: 'Machine Learning', tagline: 'Algorithms & Models', proficiency: 85 },
    { name: 'TensorFlow', tagline: 'Deep Learning', proficiency: 80 },
    { name: 'Data Analysis', tagline: 'Pandas & NumPy', proficiency: 88 },
    { name: 'SQL', tagline: 'Database Management', proficiency: 82 },
    { name: 'R Programming', tagline: 'Statistical Analysis', proficiency: 75 },
    { name: 'Data Visualization', tagline: 'Matplotlib & Seaborn', proficiency: 85 },
    { name: 'Natural Language Processing', tagline: 'Text Analytics', proficiency: 78 },
    { name: 'Computer Vision', tagline: 'Image Processing', proficiency: 72 }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills & Expertise</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            My technical proficiencies and areas of specialization
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-effect rounded-xl p-6 hover-lift group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">{skill.name}</h3>
                  <p className="text-blue-400 text-sm">{skill.tagline}</p>
                </div>
                <div className="relative w-16 h-16">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle
                            className="text-slate-700"
                            strokeWidth="8"
                            stroke="currentColor"
                            fill="transparent"
                            r="42"
                            cx="50"
                            cy="50"
                        />
                        <motion.circle
                            className="text-blue-500"
                            strokeWidth="8"
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="transparent"
                            r="42"
                            cx="50"
                            cy="50"
                            initial={{ strokeDashoffset: 264 }}
                            whileInView={{ strokeDashoffset: 264 - (264 * skill.proficiency) / 100 }}
                            viewport={{ once: true, amount: 0.8 }}
                            transition={{ duration: 1.5, ease: "easeInOut", delay: index * 0.1 + 0.5 }}
                            style={{ strokeDasharray: 264 }}
                            transform="rotate(-90 50 50)"
                        />
                    </svg>
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: 0.5, delay: index * 0.1 + 1 }}
                        className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white"
                    >
                        {skill.proficiency}%
                    </motion.span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-slate-300 text-sm">Proficiency</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5">
                  <motion.div
                    className="skill-progress h-2.5 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 1.5, ease: "easeInOut", delay: index * 0.1 + 0.5 }}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;