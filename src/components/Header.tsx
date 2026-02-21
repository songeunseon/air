import { NavLink } from 'react-router-dom'
import { Moon, Sun, MapPin, CloudSun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { useThemeStore } from '@/hooks/use-theme'
import { useAirStore } from '@/hooks/use-air-data'
import { CITIES } from '@/constants/cities'
import { cn } from '@/lib/utils'

const navLinks = [
  { to: '/', label: '대시보드' },
  { to: '/compare', label: '측정소' },
  { to: '/settings', label: '설정' },
]

export function Header() {
  const { theme, setTheme } = useThemeStore()
  const { cityId, setCityId } = useAirStore()
  const city = CITIES.find(c => c.id === cityId) || CITIES[0]

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 bg-card border-b border-primary/10">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-4 sm:gap-8">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <CloudSun className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">
            대기질 <span className="text-primary">대시보드</span>
          </h1>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Right: Location + Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden sm:flex items-center bg-muted px-3 py-1.5 rounded-full border border-border">
          <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs font-medium ml-1.5">{city.name}</span>
        </div>
        <Select
          value={cityId}
          onChange={(e) => setCityId(e.target.value)}
          className="w-24 sm:hidden text-xs h-8"
        >
          {CITIES.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </Select>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-lg bg-muted text-muted-foreground hover:text-foreground"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  )
}
