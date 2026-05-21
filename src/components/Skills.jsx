import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend & Web",
      items: [
        { name: "React / Node.js", level: "90%" },
        { name: "HTML5 / CSS3", level: "95%" },
        { name: "JavaScript / ES6+", level: "88%" },
        { name: "PHP", level: "75%" },
      ]
    },
    {
      category: "Programming Languages",
      items: [
        { name: "Python (Basics to Adv)", level: "92%" },
        { name: "C / C++ Programming", level: "85%" },
        { name: "Java Programming", level: "80%" },
      ]
    },
    {
      category: "Backend & Database",
      items: [
        { name: "Node.js / Express.js", level: "88%" },
        { name: "MongoDB", level: "85%" },
        { name: "MySQL", level: "82%" },
      ]
    },
    {
      category: "Engineering Foundations",
      items: [
        { name: "Data Structures", level: "85%" },
        { name: "Computer Networks", level: "80%" },
        { name: "Operating Systems", level: "75%" },
      ]
    },
    {
      category: "Systems & Infrastructure",
      items: [
        { name: "Linux Administration", level: "82%" },
        { name: "MS Server Basics", level: "70%" },
        { name: "Hardware Troubleshooting", level: "90%" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-indigo-600"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Efficiency Metrics</span>
          </div>
          <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 leading-none">
            Technical <br />
            <span className="text-indigo-600">Benchmarks.</span>
          </h3>
        </div>

        {/* The Progress Bar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillCategories.map((group, idx) => (
            <div 
              key={idx} 
              className={`bg-slate-50 border border-slate-100 p-10 rounded-[3rem] shadow-sm hover:shadow-xl hover:shadow-indigo-100/30 transition-all duration-500 ${idx === skillCategories.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <h4 className="text-2xl font-black text-slate-800 mb-10 flex items-center gap-3 uppercase tracking-tighter">
                <span className="w-3 h-3 bg-indigo-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(79,70,229,0.5)]"></span>
                {group.category}
              </h4>

              <div className="space-y-10">
                {group.items.map((skill, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-between items-end mb-4">
                      <span className="text-sm font-black text-slate-500 group-hover:text-indigo-600 transition-colors uppercase tracking-widest">
                        {skill.name}
                      </span>
                      {/* <span className="text-xs font-mono font-bold text-slate-400">
                        {skill.level}
                      </span> */}
                    </div>
                    
                    {/* Progress Bar Container */}
                    <div className="h-3 w-full bg-slate-200/50 rounded-full overflow-hidden p-[3px] border border-slate-200">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-violet-600 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(79,70,229,0.4)]"
                        style={{ width: skill.level }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-16 flex flex-col items-center">
          <div className="h-12 w-[1px] bg-slate-200 mb-6"></div>
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] text-center">
            * Proficiency validated through B.Sc IT coursework and full-stack deployments
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
