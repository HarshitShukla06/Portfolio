'use client'

import { useEffect, useState } from 'react'
import { Code2, Zap, Brain, GitBranch } from 'lucide-react'

const skillCategories = [
  {
    icon: Code2,
    title: 'Mobile Development',
    skills: ['Flutter', 'Kotlin', 'Java', 'React Native'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    skills: ['TensorFlow', 'PyTorch', 'Neural Networks', 'Computer Vision'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Code2,
    title: 'Web Development',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: GitBranch,
    title: 'Languages & Tools',
    skills: ['C', 'C++', 'Python', 'Git/GitHub', 'Linux'],
    color: 'from-orange-500 to-red-500',
  },
]

export default function Skills() {
  const [rotations, setRotations] = useState<number[]>(
    skillCategories.map(() => 0)
  )

  useEffect(() => {
    const interval = setInterval(() => {
      setRotations((prev) =>
        prev.map((rot) => (rot + 2) % 360)
      )
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-foreground/60 text-lg">
            Specialized in building cross-platform solutions with modern tech
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon
            return (
              <div
                key={idx}
                className="group relative"
                style={{
                  perspective: '1000px',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300">
                  <div
                    className="w-16 h-16 mb-4 rounded-lg flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, #6BBBFF, #00D9FF)`,
                    }}
                  >
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  <h3 className="text-xl font-bold mb-4">{category.title}</h3>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
