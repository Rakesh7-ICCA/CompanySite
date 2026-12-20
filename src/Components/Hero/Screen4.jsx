
import { useState } from 'react'

const projects = [
  {
    id: 'icca',
    number: '01',
    name: 'ICCA',
    domain: 'iccadvg.org',
    type: 'Institutional Website',
    description: 'A digital platform built for an academic institution.',
    url: 'https://iccadvg.org',
  },
  {
    id: 'tharun',
    number: '02',
    name: 'Tharun Scientifics',
    domain: 'tharunscientifics.in',
    type: 'Business Website',
    description: 'A digital presence for scientific products and solutions.',
    url: 'https://tharunscientifics.in',
  },
]

const Screen4 = () => {
  const [activeProject, setActiveProject] = useState(null)

  const background =
    activeProject === 'icca'
      ? 'bg-[#080808]'
      : activeProject === 'tharun'
      ? 'bg-[#101b38]'
      : 'bg-gradient-to-br from-red-400 to-red-500'

  return (
    <section
      className={`h-screen relative z-10 overflow-hidden manrope text-white `}
    >

      {/* Header */}
        <div className="flex justify-end items-start px-6 md:px-0  p8">
    
          <h2 className={`text-4xl w-1/2 md:text-6xl rounded-t-2xl px-10 font-bold tracking-tight ${background}`}>
            Our Work<span className="text-white/50">.</span>
          </h2>
        </div>
      {/* ICCA dot pattern */}

        
      <div className={`relative z-10 min-h-screen flex flex-col ${background}`}>

      {activeProject === 'icca' && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#ef4444 1px, transparent 1px)',
            backgroundSize: '25px 25px',
          }}
        />
      )}

        {/* Intro */}
        <div className="px-6 md:px-16 mt-20 mb-10">
          <p className="text-white/60 text-sm uppercase tracking-widest mb-4">
            A few things we've brought to life
          </p>
          <h3 className="text-3xl md:text-5xl max-w-3xl leading-tight font-medium">
            Ideas take shape.
            <span className="text-white/50"> Here are some of ours.</span>
          </h3>
        </div>

        {/* Project list */}
        <div
          className="px-6 md:px-16 mt-6"
          onMouseLeave={() => setActiveProject(null)}
        >
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setActiveProject(project.id)}
              className="group grid grid-cols-1 md:grid-cols-[70px_1fr_280px_40px] items-center gap-4 md:gap-8 py-9 md:py-12 border-t border-white/30"
            >
              <span className="text-sm text-white/50">
                / {project.number}
              </span>

              <h3 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight">
                {project.name}
              </h3>

              <div>
                <p className="text-sm text-white/80 mb-2">
                  {project.type}
                </p>
                <p className="text-xs text-white/50 leading-relaxed">
                  {project.description}
                </p>
                <p className="text-xs text-white/50 mt-2">
                  {project.domain}
                </p>
              </div>

              <span className="text-3xl text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">
                ↗
              </span>
            </a>
          ))}
          <div className="border-t border-white/30" />
        </div>

        {/* Footer
        <div className="mt-auto px-6 md:px-16 py-8 flex flex-col md:flex-row justify-between gap-4 text-xs tracking-wider text-white/60 uppercase">
          <span>Built with curiosity. Delivered with intent.</span>
          <span>More work is on its way ↗</span>
        </div> */}

      </div>
    </section>
  )
}

export default Screen4
