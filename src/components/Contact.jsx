import React, { useState } from 'react';
import { FiMail, FiLinkedin, FiGithub, FiSend, FiArrowUpRight } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('https://formspree.io/f/mojbdeag', formData);
      toast.success('Message dispatched cleanly straight to my inbox!');
      setFormData({ name: '', email: '', message: '' }); // Clear inputs on finish
    } catch (err) {
      toast.error('Network dispatch failure. Try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contact" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Professional Hook */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[2px] bg-slate-900"></div>
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.4em]">Available Now</span>
            </div>
            
            <h3 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-none">
              Let’s Build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">The Future.</span>
            </h3>
            
            <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12 max-w-sm">
              I’m seeking Full-Stack roles where I can contribute to high-scale product engineering. 
              Let’s discuss how I can add value to your team.
            </p>

            {/* Quick Links */}
            <div className="space-y-4">
              <a href="mailto:sarim.shk0098@gmail.com" className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl group hover:border-violet-600 transition-all shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 group-hover:bg-violet-600 group-hover:text-white transition-all">
                    <FiMail size={20} />
                  </div>
                  <span className="font-bold text-slate-700">sarim.shk0098@gmail.com</span>
                </div>
                <FiArrowUpRight className="text-slate-300 group-hover:text-violet-600 transition-all" />
              </a>

              <a href="https://www.linkedin.com/in/sarim-shaikh-2b671840b" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl group hover:border-blue-600 transition-all shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <FiLinkedin size={20} />
                  </div>
                  <span className="font-bold text-slate-700">LinkedIn Profile</span>
                </div>
                <FiArrowUpRight className="text-slate-300 group-hover:text-blue-600 transition-all" />
              </a>
            </div>
          </div>

          {/* Right Side: High-Contrast Dark Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0F172A] p-8 md:p-12 rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.15)] relative overflow-hidden">
              {/* Internal Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 blur-[100px]"></div>
              
            <form className="relative z-10 space-y-6" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Identity</label>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      value={formData.name} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">Reach Out</label>
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      value={formData.email} 
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white uppercase tracking-widest ml-1">The Brief</label>
                  <textarea 
                    rows="4" 
                    placeholder="Tell me about your project or role..." 
                    value={formData.message} 
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-600 resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-white text-slate-900 hover:bg-violet-600 hover:text-white font-black py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3 group uppercase tracking-widest text-xs"
                >
                  Dispatch Message
                  <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>

            </div>
          </div>
        </div>

        {/* Minimalist Pro Footer */}
        <div className="mt-32 pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
             <span className="text-slate-900 font-black tracking-tighter text-xl uppercase">Architect<span className="text-violet-600">.</span></span>
             <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Full Stack Product Engineer</p>
          </div>
          
          <div className="flex gap-8">
            <a href="https://github.com/sarimshaikh21" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors"><FiGithub size={20} /></a>
            <a href="/resume.pdf" download="My_Resume.pdf" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors font-bold text-xs uppercase tracking-widest">Resume</a>
          </div>
          
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">© {new Date().getFullYear()} By Copyright</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
