'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Skills from '@/components/skills'
import Projects from '@/components/projects'
import GithubImport from '@/components/github-import'
import Contact from '@/components/contact'
import ScrollProgress from '@/components/scroll-progress'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <ScrollProgress />
      <Navigation />
      <Hero />
      <Skills />
      <Projects />
      {/* <GithubImport /> */}
      <Contact />
    </main>
  )
}
