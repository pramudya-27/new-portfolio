import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { Mail, MessageCircle, Globe, ArrowUp, Code2, Layers } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-8 relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <Link to="/" className="text-2xl font-bold tracking-wider group flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="text-neon">&lt;</span>
              <span className="text-white">{profile.name}</span>
              <span className="text-neon">/&gt;</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              Building backend, AI, network, and DevOps projects through continuous learning and practical implementation.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-3">
            <Link
              to="/projects"
              className="p-3 text-neon hover:text-white transition-colors bg-neon/10 rounded-lg hover:bg-neon/20 border border-neon/30 flex items-center gap-2 text-xs font-mono"
            >
              <Layers size={18} />
              <span>All Projects Archive</span>
            </Link>

            <a 
              href={profile.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 text-gray-400 hover:text-neon transition-colors bg-charcoal-light rounded-lg hover:bg-neon/10 border border-white/5"
              aria-label="GitHub"
            >
              <Code2 size={20} />
            </a>
            <a 
              href={profile.whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 text-gray-400 hover:text-neon transition-colors bg-charcoal-light rounded-lg hover:bg-neon/10 border border-white/5"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
            <a 
              href={profile.emailLink} 
              className="p-3 text-gray-400 hover:text-neon transition-colors bg-charcoal-light rounded-lg hover:bg-neon/10 border border-white/5"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a 
              href={profile.portfolio} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 text-gray-400 hover:text-neon transition-colors bg-charcoal-light rounded-lg hover:bg-neon/10 border border-white/5"
              aria-label="Portfolio Link"
            >
              <Globe size={20} />
            </a>
            <button
              onClick={scrollToTop}
              className="p-3 text-neon hover:text-charcoal-base bg-neon/10 hover:bg-neon transition-colors rounded-lg border border-neon/30 ml-2"
              aria-label="Back to Top"
              title="Back to Top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-gray-500 text-xs gap-4">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono text-neon/70">SYS_STATUS: OPERATIONAL</p>
        </div>
      </div>
    </footer>
  );
};
