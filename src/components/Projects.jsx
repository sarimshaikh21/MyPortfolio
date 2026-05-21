import React from 'react';
import { FiGithub, FiExternalLink, FiLayers, FiCode, FiTerminal } from 'react-icons/fi';

const Projects = () => {
  const projectData = [
    {
      title: "Helpdesk Ticketing System",
      description: "A centralized MERN support system with role-based access control and real-time ticket tracking. Engineered for enterprise reliability.",
      tags: ["MongoDB", "Express", "React", "Node"],
      type: "Productivity",
      github: "https://github.com/sarimshaikh21/helpdesk-ticketing-system",
      link: "https://helpdesk-ticketing-system-alpha.vercel.app/login",
      accent: "from-blue-500 to-indigo-600"
    },
    {
      title: "GridPulse Social Media",
      description: "A high-scale social media engine featuring real-time feeds, image processing, and complex relational logic in a NoSQL environment.",
      tags: ["MERN","Socket.io", "Cloudinary"],
      type: "Social Media",
      github: "https://github.com/sarimshaikh21/GridPulse-Social-Media-App-",
      link: "https://grid-pulse-delta.vercel.app/",
      accent: "from-violet-500 to-fuchsia-600"
    },
    // {
    //   title: "Architecture Alpha",
    //   description: "A conceptual microservices backbone designed for high-concurrency e-commerce environments and inventory synchronization.",
    //   tags: ["Redis", "Docker", "Mongoose"],
    //   type: "System Design",
    //   github: "#",
    //   link: "#",
    //   accent: "from-emerald-500 to-teal-600"
    // },
    // {
    //   title: "Automation Beta",
    //   description: "AI-driven middleware for automated performance monitoring and code-quality auditing across full-stack applications.",
    //   tags: ["OpenAI", "React", "Postgres"],
    //   type: "AI / SaaS",
    //   github: "#",
    //   link: "#",
    //   accent: "from-amber-500 to-orange-600"
    // }
  ];

  return (
    <section id="projects" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header - High Contrast Light Theme */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-slate-900"></div>
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.4em]">Case Studies</span>
            </div>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900">
              Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 font-outline-2">Artifacts.</span>
            </h3>
          </div>
          <p className="text-slate-500 font-medium max-w-xs text-sm leading-relaxed border-l-2 border-slate-200 pl-6">
            A showcase of full-stack engineering, bridging the gap between raw data and fluid interfaces.
          </p>
        </div>

        {/* Project Grid - Dark Cards on Light Background */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectData.map((project, index) => (
            <div 
              key={index}
              className="group relative bg-[#0F172A] rounded-[3rem] p-1 shadow-2xl transition-all duration-500 hover:scale-[1.02]"
            >
              <div className="relative bg-[#0F172A] rounded-[2.9rem] p-8 md:p-12 overflow-hidden h-full">
                
                {/* Accent Glow inside card */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.accent} opacity-10 blur-3xl rounded-full transition-opacity group-hover:opacity-30`}></div>

                <div className="flex justify-between items-start mb-12">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.accent} flex items-center justify-center text-white shadow-lg`}>
                    <FiTerminal size={24} />
                  </div>
                  <div className="flex gap-3 cursor-pointer z-50 opacity-100">
                    <a href={project.github} target='_blank' className="p-3 bg-slate-800/50 text-slate-400 rounded-full hover:text-white transition-colors border border-slate-700">
                      <FiGithub size={20} />
                    </a>
                    <a href={project.link}  target='_blank' rel='noopener noreferrer' className="p-3 bg-slate-800/50 text-slate-400 rounded-full hover:text-white transition-colors border border-slate-700">
                      <FiExternalLink size={20}/>
                    </a>
                  </div>
                </div>

                <div className="mb-12 relative z-10">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">
                    {project.type}
                  </span>
                  <h4 className="text-3xl font-black text-white mb-4 tracking-tight">
                    {project.title}
                  </h4>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-sm">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags - Light on Dark */}
                <div className="flex flex-wrap gap-2 pt-8 border-t border-slate-800/50">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-4 py-1.5 bg-slate-800/50 text-slate-300 text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Abstract Tech Icon */}
                <FiLayers className="absolute -bottom-10 -right-10 text-slate-800/20 text-[200px] group-hover:text-slate-800/40 transition-all duration-700 rotate-12" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
