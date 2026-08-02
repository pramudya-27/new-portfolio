import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { Send, Terminal, Phone, Mail, MessageCircle, Code2, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setErrorMessage('Please fill out all required fields (Name, Email, Message).');
      return;
    }

    setFormStatus('submitting');
    
    // Simulate submission feedback
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrorMessage('');
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-charcoal-base">
      <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto glass-card overflow-hidden border border-white/10 p-1 shadow-2xl"
        >
          <div className="bg-[#0a0a0a] rounded-xl flex flex-col lg:flex-row">
            
            {/* Left side info */}
            <div className="w-full lg:w-5/12 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-neon mb-6 font-mono text-xs border border-neon/30 bg-neon/10 px-3 py-1 rounded-full w-fit">
                  <Terminal size={14} />
                  <span>~/initialize_contact.sh</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white leading-tight">
                  Let’s Build <span className="text-neon">Reliable and Intelligent Systems.</span>
                </h2>
                
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                  I am open to internship, entry-level, project-based, and collaborative opportunities related to backend development, AI engineering, computer networking, DevOps, cloud infrastructure, and IoT.
                </p>

                {/* Direct Action Links */}
                <div className="space-y-3 mb-8">
                  <a
                    href={profile.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-charcoal-light border border-white/5 hover:border-neon/50 text-gray-200 hover:text-neon transition-all duration-300 text-xs font-mono group"
                  >
                    <div className="p-2 rounded bg-neon/10 text-neon group-hover:bg-neon group-hover:text-charcoal-base transition-colors">
                      <MessageCircle size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] text-gray-500 uppercase">WhatsApp</span>
                      <span className="font-bold">Chat on WhatsApp</span>
                    </div>
                  </a>

                  <a
                    href={profile.emailLink}
                    className="flex items-center gap-3 p-3 rounded-lg bg-charcoal-light border border-white/5 hover:border-neon/50 text-gray-200 hover:text-neon transition-all duration-300 text-xs font-mono group"
                  >
                    <div className="p-2 rounded bg-neon/10 text-neon group-hover:bg-neon group-hover:text-charcoal-base transition-colors">
                      <Mail size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] text-gray-500 uppercase">Email</span>
                      <span className="font-bold">{profile.email}</span>
                    </div>
                  </a>

                  <a
                    href={profile.phoneLink}
                    className="flex items-center gap-3 p-3 rounded-lg bg-charcoal-light border border-white/5 hover:border-neon/50 text-gray-200 hover:text-neon transition-all duration-300 text-xs font-mono group"
                  >
                    <div className="p-2 rounded bg-neon/10 text-neon group-hover:bg-neon group-hover:text-charcoal-base transition-colors">
                      <Phone size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] text-gray-500 uppercase">Phone</span>
                      <span className="font-bold">{profile.phoneDisplay}</span>
                    </div>
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-charcoal-light border border-white/5 hover:border-neon/50 text-gray-200 hover:text-neon transition-all duration-300 text-xs font-mono group"
                  >
                    <div className="p-2 rounded bg-neon/10 text-neon group-hover:bg-neon group-hover:text-charcoal-base transition-colors">
                      <Code2 size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] text-gray-500 uppercase">GitHub Profile</span>
                      <span className="font-bold">github.com/pramudya-27</span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 pt-4 border-t border-white/5">
                <MapPin size={14} className="text-neon" />
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Right side form */}
            <div className="w-full lg:w-7/12 p-8 md:p-10 bg-charcoal-light/20 flex flex-col justify-between">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <h3 className="text-lg font-bold text-white mb-2 font-mono flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-neon"></span>
                  Send a Direct Message
                </h3>

                {formStatus === 'success' && (
                  <div className="p-4 rounded-lg bg-neon/10 border border-neon/50 text-neon text-xs font-mono flex items-center gap-2">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>Thank you! Your message has been prepared. Feel free to also reach out via WhatsApp or Email directly!</span>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-xs font-mono flex items-center gap-2">
                    <AlertCircle size={18} className="shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-gray-400 mb-1 uppercase tracking-wider">
                      Name *
                    </label>
                    <input 
                      type="text" 
                      id="name" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-charcoal-base border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon transition-colors"
                      placeholder="Your Full Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-gray-400 mb-1 uppercase tracking-wider">
                      Email *
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-charcoal-base border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono text-gray-400 mb-1 uppercase tracking-wider">
                    Subject
                  </label>
                  <input 
                    type="text" 
                    id="subject" 
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-charcoal-base border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon transition-colors"
                    placeholder="Project / Collaboration / Opportunity"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-gray-400 mb-1 uppercase tracking-wider">
                    Message *
                  </label>
                  <textarea 
                    id="message" 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-charcoal-base border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon transition-colors resize-none"
                    placeholder="Tell me about your project, team, or opportunity..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 bg-neon text-charcoal-base hover:bg-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(57,255,20,0.2)]"
                >
                  <Send size={16} />
                  {formStatus === 'submitting' ? 'Processing...' : 'Send Message'}
                </button>
              </form>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
