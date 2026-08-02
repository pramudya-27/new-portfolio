import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../../data/profile';
import { Menu, X, MessageSquare, Code } from 'lucide-react';
import { cn } from '../../utils/cn';

interface NavItem {
  name: string;
  href: string;
  path?: string;
  isRoute?: boolean;
}

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  const navLinks: NavItem[] = [
    { name: 'Home', href: '/#home', path: '/' },
    { name: 'About', href: '/#about', path: '/#about' },
    { name: 'Education', href: '/#education', path: '/#education' },
    { name: 'Expertise', href: '/#expertise', path: '/#expertise' },
    { name: 'Projects', href: '/projects', isRoute: true },
    { name: 'Experience', href: '/#experience', path: '/#experience' },
    { name: 'Certifications', href: '/#certifications', path: '/#certifications' },
    { name: 'Contact', href: '/#contact', path: '/#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link: NavItem) => {
    setMobileMenuOpen(false);
    if (link.isRoute) {
      navigate('/projects');
      return;
    }

    if (!isHomePage) {
      navigate(link.href);
    } else {
      const hash = link.href.split('#')[1];
      if (hash) {
        const elem = document.getElementById(hash);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled ? 'glass py-3 border-white/5 shadow-lg' : 'bg-transparent py-5'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-wider group flex items-center gap-2">
          <span className="text-neon">&lt;</span>
          <span className="group-hover:text-neon transition-colors text-white">{profile.initials}</span>
          <span className="text-neon">/&gt;</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link)}
              className={cn(
                "text-sm font-medium transition-colors relative group bg-transparent border-none cursor-pointer",
                location.pathname === link.href ? "text-neon" : "text-gray-400 hover:text-white"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </nav>

        {/* CTA Button & Dedicated Projects Button */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/projects"
            className="px-4 py-2 text-xs font-mono border border-white/10 text-gray-300 rounded-full hover:border-neon hover:text-neon transition-all duration-300 flex items-center gap-1.5"
          >
            <Code size={14} />
            All Projects Page
          </Link>

          <button
            onClick={() => handleNavClick({ name: 'Contact', href: '/#contact' })}
            className="px-5 py-2 text-sm font-medium border border-neon/50 text-neon rounded-full hover:bg-neon hover:text-charcoal-base transition-all duration-300 shadow-[0_0_15px_rgba(57,255,20,0.1)] hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] flex items-center gap-2"
          >
            <MessageSquare size={16} />
            Let's Connect
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-gray-300 hover:text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-charcoal-card border-b border-white/10 p-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link)}
              className="text-left text-gray-300 hover:text-neon font-medium text-lg transition-colors py-1 bg-transparent border-none"
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => handleNavClick({ name: 'Contact', href: '/#contact' })}
            className="mt-2 px-5 py-3 text-center font-medium border border-neon text-neon rounded-lg hover:bg-neon hover:text-charcoal-base transition-colors flex items-center justify-center gap-2"
          >
            <MessageSquare size={18} />
            Let's Connect
          </button>
        </div>
      )}
    </header>
  );
};
