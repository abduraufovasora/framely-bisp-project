"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Camera, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

type User = {
  id: number
  name: string
  email: string
  role: string
}

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("user")

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const links = [{ name: "Browse", href: "/photographers" }]

  if (user?.role === "client") {
    links.push({ name: "Dashboard", href: "/dashboard/client" })
  }

  if (user?.role === "photographer") {
    links.push({ name: "Dashboard", href: "/dashboard/photographer" })
  }

  function handleLogout() {
    localStorage.removeItem("user")
    window.location.href = "/"
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Camera className="h-7 w-7 text-primary" />
          <span className="text-xl font-semibold">Framely</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "text-sm font-medium text-primary"
                  : "text-sm font-medium text-muted-foreground hover:text-primary"
              }
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground">{user.name}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href
                    ? "text-sm font-medium text-primary"
                    : "text-sm font-medium text-foreground"
                }
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-3 border-t">
              {user ? (
                <div className="flex flex-col gap-3">
                  <span className="text-sm text-muted-foreground">{user.name}</span>
                  <Button variant="ghost" className="justify-start px-0" onClick={handleLogout}>
                    Log out
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link href="/login" onClick={() => setMenuOpen(false)}>
                    Sign in
                  </Link>
                  <Link href="/register" onClick={() => setMenuOpen(false)}>
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}