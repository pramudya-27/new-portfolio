import { Suspense, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../../data/profile';
import { Canvas } from '@react-three/fiber';
import { NetworkScene } from '../three/NetworkScene';
import { ChevronRight, Mail, Sparkles, MapPin, Briefcase, GraduationCap, Code2 } from 'lucide-react';

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.animatedRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-40 md:opacity-100 pointer-events-none md:pointer-events-auto">
        <Suspense fallback={<div className="w-full h-full bg-charcoal-base"></div>}>
          <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#39ff14" />
            <NetworkScene isMobile={typeof window !== 'undefined' && window.innerWidth < 768} />
          </Canvas>
        </Suspense>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl">
          {/* Top Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon/10 border border-neon/30 text-neon text-xs font-mono mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-neon animate-pulse"></span>
            {profile.label}
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4 tracking-tight"
          >
            {profile.mainHeadline}
          </motion.h1>

          {/* Animated Sub-headline Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center gap-2 text-xl md:text-2xl font-bold mb-6 text-neon"
          >
            <Sparkles size={22} className="text-neon animate-spin-slow shrink-0" />
            <span>Specializing as</span>
            <div className="relative h-8 overflow-hidden inline-block min-w-[220px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-0 text-white underline decoration-neon underline-offset-4"
                >
                  {profile.animatedRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Highlight Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl font-medium text-gray-200 mb-4"
          >
            {profile.highlightHeadline}
          </motion.p>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-base md:text-lg text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            {profile.supportingDescription}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-neon text-charcoal-base font-bold rounded-lg hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              Explore My Projects
              <ChevronRight size={20} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/20 text-white font-medium rounded-lg hover:border-neon hover:text-neon transition-colors duration-300"
            >
              <Mail size={20} />
              Contact Me
            </a>
          </motion.div>

          {/* Status Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/10 pt-8"
          >
            <div className="flex items-center gap-3">
              <GraduationCap className="text-neon shrink-0" size={18} />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Academic</span>
                <span className="text-xs text-gray-300 font-medium">Informatics Student</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-neon shrink-0" size={18} />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Location</span>
                <span className="text-xs text-gray-300 font-medium">{profile.location}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Briefcase className="text-neon shrink-0" size={18} />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Status</span>
                <span className="text-xs text-neon font-medium">Open to Internship & Entry-Level</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Code2 className="text-neon shrink-0" size={18} />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Collaboration</span>
                <span className="text-xs text-gray-300 font-medium">Available for Projects</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-charcoal-base to-transparent z-10 pointer-events-none"></div>
    </section>
  );
};
