import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Certificates = () => {
  const certificates = [
    {
      title: "Deloitte Technology Consulting",
      issuer: "Deloitte",
      date: "2024",
      description: "Advanced consulting methodologies and technology implementation strategies",
      image: "Professional Deloitte certificate with company branding and official seal",
      credentialId: "DTC-2024-001"
    },
    {
      title: "Microsoft Azure AI Fundamentals",
      issuer: "Microsoft",
      date: "2024",
      description: "Comprehensive understanding of AI services and machine learning on Azure platform",
      image: "Microsoft Azure AI certification badge with cloud and AI symbols",
      credentialId: "AI-900"
    },
    {
      title: "Intel AI for Everyone",
      issuer: "Intel",
      date: "2023",
      description: "Foundational knowledge of artificial intelligence and its practical applications",
      image: "Intel AI certification with processor chip design and AI neural network graphics",
      credentialId: "INTEL-AI-2023"
    },
    {
      title: "Data Science Professional Certificate",
      issuer: "IBM",
      date: "2023",
      description: "Complete data science workflow from data collection to model deployment",
      image: "IBM Data Science certificate with data visualization and analytics symbols",
      credentialId: "IBM-DS-PRO"
    },
    {
      title: "Machine Learning Specialization",
      issuer: "Stanford University",
      date: "2023",
      description: "Advanced machine learning algorithms and deep learning techniques",
      image: "Stanford University machine learning certificate with university seal",
      credentialId: "STAN-ML-2023"
    },
    {
      title: "Google Cloud Professional Data Engineer",
      issuer: "Google Cloud",
      date: "2024",
      description: "Design and build data processing systems on Google Cloud Platform",
      image: "Google Cloud certification badge with cloud infrastructure graphics",
      credentialId: "GCP-PDE-2024"
    }
  ];

  const handleViewCertificate = (certificateTitle) => {
    toast({
      title: "🚧 Certificate Viewer",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <section id="certificates" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Certifications</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Professional certifications and achievements in technology and data science
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-effect rounded-xl overflow-hidden hover-lift group"
            >
              {/* Certificate Image */}
              <div className="relative overflow-hidden">
                <img  
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                 src="https://images.unsplash.com/photo-1702306257239-52fac9e29b79" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="bg-yellow-500 text-black p-2 rounded-full">
                    <Award className="h-5 w-5" />
                  </div>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {cert.date}
                  </span>
                </div>
              </div>

              {/* Certificate Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{cert.title}</h3>
                <p className="text-blue-200 font-medium mb-3">{cert.issuer}</p>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  {cert.description}
                </p>
                
                {/* Credential ID */}
                <div className="mb-4">
                  <span className="text-xs text-white/50">Credential ID: </span>
                  <span className="text-xs text-white font-mono">{cert.credentialId}</span>
                </div>

                {/* View Certificate Button */}
                <Button
                  onClick={() => handleViewCertificate(cert.title)}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-semibold"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Certificate
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "6+", label: "Certifications" },
            { number: "4", label: "Tech Giants" },
            { number: "2024", label: "Latest Cert" },
            { number: "100%", label: "Verified" }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-blue-200">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;