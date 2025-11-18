'use client'

import { useState } from 'react'
import { Github, Loader2, AlertCircle, CheckCircle } from 'lucide-react'

export default function GithubImport() {
  const [username, setUsername] = useState('')
  const [repos, setRepos] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleFetchRepos = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username.trim()) {
      setError('Please enter a GitHub username')
      return
    }

    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
      )

      if (!response.ok) {
        throw new Error('User not found or GitHub API error')
      }

      const data = await response.json()
      setRepos(data)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch repositories')
      setRepos([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Import from GitHub
            </span>
          </h2>
          <p className="text-foreground/60 text-lg">
            Connect your GitHub account to display your repositories
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <form
            onSubmit={handleFetchRepos}
            className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Github
                  className="absolute left-3 top-3 text-foreground/40"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Enter your GitHub username..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  'Fetch Repos'
                )}
              </button>
            </div>

            {error && (
              <div className="mt-4 flex items-center gap-2 text-red-400">
                <AlertCircle size={18} />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {success && (
              <div className="mt-4 flex items-center gap-2 text-green-400">
                <CheckCircle size={18} />
                <span className="text-sm">Successfully fetched repositories!</span>
              </div>
            )}
          </form>
        </div>

        {repos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-foreground flex-1 group-hover:text-primary transition-colors">
                    {repo.name}
                  </h3>
                  <Github size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>

                <p className="text-sm text-foreground/60 mb-4 line-clamp-2">
                  {repo.description || 'No description'}
                </p>

                <div className="flex items-center justify-between text-xs text-foreground/50">
                  <span>
                    {repo.language && (
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded">
                        {repo.language}
                      </span>
                    )}
                  </span>
                  <span>⭐ {repo.stargazers_count}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
