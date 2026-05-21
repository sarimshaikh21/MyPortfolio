import { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : 'unset';
  }, [navOpen]);

  const links = [
     { name: 'About', path: '#about' },
    { name: 'Skills', path: '#skills' },
    { name: 'Projects', path: '#projects' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled 
        ? 'bg-slate-50/70 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm' 
        : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo with 3D shadow effect */}
         <div className="flex items-center gap-3 group cursor-pointer">
           <a href="#"> <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-blue-600 rounded-2xl flex items-center justify-center font-bold text-white shadow-[0_8px_16px_rgb(124,58,237,0.3)] group-hover:scale-110 transition-transform">
             A
            </div></a>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-slate-900 leading-none">
                ARCHITECT<span className="text-violet-600">.</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase leading-none mt-1">
                Full Stack
              </span>
            </div>
          </div>

          {/* Desktop Links - Minimalist Capsule Style */}
          <div className="hidden md:flex items-center bg-white/50 border border-slate-100 rounded-full px-2 py-1.5 shadow-inner">
            {links.map((link) => (
              <a 
                key={link.name} 
                href={link.path} 
                className="px-6 py-2 text-sm font-bold text-slate-500 hover:text-slate-900 rounded-full transition-all hover:bg-white"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a 
              href="#contact" 
              className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-2xl hover:bg-violet-600 shadow-xl shadow-slate-200 transition-all active:scale-95"
            >
              Contact
            </a>
          </div>

          {/* Mobile Button */}
          <button 
            onClick={() => setNavOpen(!navOpen)}
            className="md:hidden relative z-[1000] p-2 bg-white rounded-xl shadow-md border border-slate-100 text-slate-900"
          >
            {navOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Clean White Glass */}
      <div className={`fixed inset-0 bg-slate-50/98 backdrop-blur-2xl z-[900] transition-all duration-700 flex flex-col items-center justify-center gap-10 ${
        navOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full pointer-events-none'
      }`}>
        <p className="text-xs font-black text-slate-300 tracking-[0.5em] uppercase">Navigation</p>
        {links.map((link) => (
          <a 
            key={link.name} 
            href={link.path} 
            onClick={() => setNavOpen(false)}
            className="text-5xl font-black text-slate-900 hover:text-violet-600 transition-all hover:tracking-widest"
          >
            {link.name}
          </a>
        ))}
      </div>
    </>
  );
};

export default Navbar;
