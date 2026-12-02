import { Link, useLocation } from 'react-router-dom'
import { ScrollText, FlaskConical, Info, Menu, X } from 'lucide-react'
import { useState } from 'react'

const NAV_LINKS = [
  { to: '/', label: 'Converter', icon: ScrollText },
  { to: '/evaluation', label: 'Evaluation', icon: FlaskConical },
  { to: '/about', label: 'About', icon: Info },
]

export default function Header() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-ink-950/80 backdrop-blur-lg border-b border-ink-700/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-modi-500 to-parchment-500 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow">
              <ScrollText className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-display font-bold text-white leading-tight">
                Modi Lipi <span className="text-gradient">AI</span> Converter
              </h1>
            </div>
          </Link>

          {/* Research Badge */}
          <div className="hidden md:flex items-center">
            <span className="badge-research">
              <FlaskConical className="w-3 h-3" />
              Research Prototype
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-modi-500/15 text-modi-400 border border-modi-500/25'
                      : 'text-ink-400 hover:text-white hover:bg-ink-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl text-ink-400 hover:text-white hover:bg-ink-800 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="md:hidden pb-4 pt-2 space-y-1 animate-fade-in">
            {NAV_LINKS.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-modi-500/15 text-modi-400'
                      : 'text-ink-400 hover:text-white hover:bg-ink-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              )
            })}
            <div className="px-4 pt-2">
              <span className="badge-research">
                <FlaskConical className="w-3 h-3" />
                Research Prototype
              </span>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
