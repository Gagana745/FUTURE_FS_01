import React from 'react'

const sampleProjects = [
  {
    title: 'Project One',
    description: 'Personal portfolio built with React + Vite. Clean, responsive, and deployable.'
  },
  {
    title: 'Project Two',
    description: 'Mini web projects'
  }
]

export default function Projects(){
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="grid">
          {sampleProjects.map((p, i) => (
            <article key={i} className="card">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
