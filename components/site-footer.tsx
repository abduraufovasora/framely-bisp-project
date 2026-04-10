import Link from "next/link"
import { Camera } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2">
              <Camera className="h-7 w-7 text-primary" />
              <span className="text-2xl font-semibold text-foreground">Framely</span>
            </div>
            <p className="mt-4 max-w-sm text-muted-foreground">
              Connect with talented photographers for your special moments.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Platform</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <Link href="/photographers" className="hover:text-foreground">
                    Browse Photographers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Contact</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
          2026 Framely. All rights reserved.
        </div>
      </div>
    </footer>
  )
}