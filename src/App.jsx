import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certificates from '@/components/Certificates';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>AI & Data Science Portfolio - Professional Developer</title>
        <meta name="description" content="Professional portfolio showcasing AI and Data Science projects, skills, and certifications. Explore innovative solutions and cutting-edge technology implementations." />
        <meta property="og:title" content="AI & Data Science Portfolio - Professional Developer" />
        <meta property="og:description" content="Professional portfolio showcasing AI and Data Science projects, skills, and certifications. Explore innovative solutions and cutting-edge technology implementations." />
      </Helmet>
      
      <div className="min-h-screen bg-slate-900">
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;