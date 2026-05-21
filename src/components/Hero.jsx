import React from 'react';
import { FiArrowRight, FiCode, FiDatabase, FiServer, FiLayers } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center bg-[#F8FAFC] text-slate-900 pt-24 overflow-hidden relative">
      {/* Premium Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-200/30 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left: Content Section */}
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-violet-600 animate-pulse"></span>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Available for Hire</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6 leading-[0.85] text-slate-900">
            Full-Stack <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">
              Architect.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-500 leading-relaxed mb-10 max-w-lg font-medium">
            I build <span className="text-slate-900 font-bold underline decoration-violet-500/30">resilient digital products</span> using the MERN stack. My focus is on writing clean, scalable code that delivers exceptional user experiences.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
           <a href="#projects"> <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-violet-600 shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all flex items-center gap-2 group active:scale-95">
              Explore Projects
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button></a>
            <button className="px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-sm">
              <a href="/resume.pdf"       // Files in the public folder are accessed directly via the root "/" path
    download="My_Resume.pdf">Get CV</a>
            </button>
          </div>

          {/* Social Proof Tech Bar */}
          <div className="flex items-center gap-6 p-4 bg-white/50 backdrop-blur-md rounded-2xl border border-white inline-flex shadow-sm">
            <div className="flex gap-4 text-slate-400">
              <FiCode size={20} className="hover:text-violet-600 transition-colors" />
              <FiServer size={20} className="hover:text-violet-600 transition-colors" />
              <FiDatabase size={20} className="hover:text-violet-600 transition-colors" />
            </div>
            <div className="h-4 w-[1px] bg-slate-200"></div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">MERN Specialist</span>
          </div>
        </div>

        {/* Right: The "Bento-Visual" Side */}
        <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
          {/* Main Photo Container */}
          <div className="relative w-72 h-[450px] md:w-[420px] md:h-[550px] bg-white rounded-[3rem] p-4 shadow-[0_40px_80px_rgba(0,0,0,0.05)] border border-white">
            <div className="w-full h-full bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center justify-center relative overflow-hidden group">
               {/* Decorative Grid Pattern */}
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://transparenttextures.com')]"></div>
               
               <div className="flex flex-col items-center text-slate-300">
                  <FiLayers size={48} className="mb-4 animate-bounce" />
                  <span className="text-[10px] font-black tracking-[0.4em] uppercase">Deploying_Visual</span>
               </div>

               {/* Floating Code Card (Recruiters LOVE this) */}
               <div className="absolute top-10 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden md:block animate-float">
                  <div className="flex gap-1.5 mb-3">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </div>
                  <code className="text-[10px] text-slate-500 font-mono leading-none">
                    <p className="text-violet-600">const</p> developer = &#123; <br />
                    &nbsp;&nbsp;skill: <span className="text-blue-500">'FullStack'</span>, <br />
                    &nbsp;&nbsp;status: <span className="text-blue-500">'Hireable'</span> <br />
                    &#125;
                  </code>
               </div>

               {/* Floating System Status */}
               <div className="absolute bottom-10 -right-6 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl hidden md:block animate-float-delayed">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Systems Active</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
