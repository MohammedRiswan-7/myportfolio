import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/20 backdrop-blur-sm py-8">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-white/70">Made with</span>
            <Heart className="h-4 w-4 text-red-400 fill-current" />
            <span className="text-white/70">by Your Name</span>
          </div>
          
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>
          
          <div className="mt-4 flex justify-center space-x-6 text-sm">
            <span className="text-white/50 hover:text-white/70 cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="text-white/50 hover:text-white/70 cursor-pointer transition-colors">
              Terms of Service
            </span>
            <span className="text-white/50 hover:text-white/70 cursor-pointer transition-colors">
              Sitemap
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;