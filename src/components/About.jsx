import React from 'react';
import { FiBookOpen, FiTarget, FiCode, FiZap } from 'react-icons/fi';

const About = () => {
  const stats = [
    { label: 'Education', val: 'B.Sc IT Graduate', icon: <FiBookOpen />, color: 'bg-violet-600' },
    { label: 'Focus', val: 'MERN Stack', icon: <FiCode />, color: 'bg-blue-600' },
    { label: 'Goal', val: 'Product Engineering', icon: <FiTarget />, color: 'bg-indigo-600' },
  ];

  return (
    <section id="about" className="py-24 bg-[#F8FAFC] text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Content with Unique Typography */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[1px] w-12 bg-violet-600"></div>
              <span className="text-[10px] font-black text-violet-600 uppercase tracking-[0.3em]">The Philosophy</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tight text-slate-900 leading-tight">
              Engineering with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">
                Purpose & Precision.
              </span>
            </h2>

            <div className="space-y-6 text-slate-500 text-lg font-medium leading-relaxed">
              <p>
                My foundation as a <span className="text-slate-900 font-bold">B.Sc IT graduate</span> allows me to approach problems with a computer science mindset, ensuring every line of code is optimized for performance.
              </p>
              <p>
                In the <span className="text-slate-900 font-bold">MERN ecosystem</span>, I don't just build features; I architect systems. I focus on creating high-performance, scalable backends paired with intuitive, fluid frontends.
              </p>
              <p>
                I am driven by the goal of becoming a core contributor in a <span className="text-slate-900 font-bold">product-first company</span>, where technical quality and user experience are the highest priorities.
              </p>
            </div>
          </div>

          {/* Right: Modern Bento Grid Cards */}
          <div className="relative">
            {/* Background decorative element */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-violet-100 rounded-full blur-3xl opacity-50 -z-10"></div>
            
            <div className="grid grid-cols-1 gap-4">
              {stats.map((item, index) => (
                <div 
                  key={index}
                  className="group relative p-8 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-[0_30px_60px_rgba(0,0,0,0.05)] transition-all duration-500 overflow-hidden"
                >
                  {/* Subtle hover icon bg */}
                  <div className={`absolute -right-6 -bottom-6 text-slate-50 transition-transform duration-700 group-hover:-rotate-12 group-hover:scale-110 opacity-50`}>
                    {React.cloneElement(item.icon, { size: 140 })}
                  </div>

                  <div className="relative z-10 flex items-center gap-6">
                    <div className={`${item.color} p-4 rounded-2xl text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                      {React.cloneElement(item.icon, { size: 28 })}
                    </div>
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">
                        {item.label}
                      </h3>
                      <p className="text-2xl font-black text-slate-800 tracking-tight">
                        {item.val}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Unique "Trust" Badge */}
            <div className="mt-8 flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-4 py-3 px-6 bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-200">
                <FiZap className="text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold uppercase tracking-widest leading-none">
                  Ready for Production Scale
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
