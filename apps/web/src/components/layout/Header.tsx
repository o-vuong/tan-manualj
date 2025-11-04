import { Link } from '@tanstack/react-router'
import { Button } from '../ui/button'

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold">Manual J Calculator</span>
        </Link>
        <nav className="flex items-center space-x-4">
          <Link to="/calculator">
            <Button variant="ghost">Calculator</Button>
          </Link>
          <Link to="/auth/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to="/auth/register">
            <Button>Sign Up</Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}

