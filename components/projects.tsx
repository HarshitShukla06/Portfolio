'use client'

import { ExternalLink, Github, Sparkles } from 'lucide-react'

const featuredProjects = [
  {
    title: 'AI-Powered Mobile App',
    description: 'A Flutter application leveraging machine learning for real-time image recognition and processing.',
    tech: ['Flutter', 'TensorFlow', 'Python', 'Firebase'],
    image: '/flutter-ai-app-interface.jpg',
    link: '#',
    github: '#',
  },
  {
    title: 'Full-Stack Web Platform',
    description: 'Modern web platform built with Next.js and React, featuring real-time data synchronization.',
    tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
    image: '/web-dashboard-interface.jpg',
    link: '#',
    github: '#',
  },
  {
    title: 'Real-time Analytics Dashboard',
    description: 'Cross-platform analytics solution with live data streaming and visualization.',
    tech: ['React', 'WebSocket', 'Node.js', 'D3.js'],
    image: '/analytics-dashboard-charts.png',
    link: '#',
    github: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-4">
            <Sparkles size={16} className="text-primary" />
            <span className="text-primary text-sm font-medium">Featured Projects</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Recent Work
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {featuredProjects.map((project, idx) => (
            <div
              key={idx}
              className="group relative bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-foreground/60 mb-6">{project.description}</p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-secondary/20 text-white border border-1 rounded text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative h-64 rounded-lg overflow-hidden bg-background/50">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
