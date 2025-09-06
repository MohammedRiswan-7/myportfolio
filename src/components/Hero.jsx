import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
const Hero = () => {
  const handleCTAClick = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  const handleSocialClick = platform => {
    toast({
      title: "🚧 Social Link",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  return <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} className="text-center md:text-left">
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="text-xl md:text-2xl text-blue-400 mb-4 font-light">AI & Data Science Student</motion.p>
            
            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4
          }} className="text-5xl md:text-7xl font-bold mb-6 text-white">
              MOHAMED RISWAN
            </motion.h1>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.6
          }} className="text-lg text-slate-300 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Passionate about transforming data into insights and building intelligent solutions 
              that make a difference in the world.
            </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.8
          }} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button onClick={handleCTAClick} size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 text-lg font-semibold rounded-full shadow-lg shadow-blue-600/30 hover-lift">
                Download CV
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <div className="flex justify-center space-x-4">
                {[{
                icon: Github,
                label: 'GitHub'
              }, {
                icon: Linkedin,
                label: 'LinkedIn'
              }, {
                icon: Mail,
                label: 'Email'
              }].map(({
                icon: Icon,
                label
              }) => <button key={label} onClick={() => handleSocialClick(label)} className="p-3 glass-effect rounded-full hover-lift transition-all duration-300 hover:bg-white/10" aria-label={label}>
                    <Icon className="h-6 w-6 text-white" />
                  </button>)}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className="relative flex justify-center items-center">
            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-3xl opacity-30 floating-animation"></div>
             <img className="relative w-80 h-80 md:w-96 md:h-96 rounded-full object-cover border-4 border-slate-700 shadow-2xl glow-effect" alt="Professional headshot of an AI & Data Science student" src="https://images.unsplash.com/photo-1697800132445-857f02ff51df" />
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Hero;