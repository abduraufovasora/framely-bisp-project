import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-6">
            About Framely
          </h1>

          <div className="space-y-6 text-muted-foreground leading-8">
            <p>
              Framely is a photography booking platform designed to connect clients
              with professional photographers through a simple and user-friendly web system.
            </p>

            <p>
              The platform allows clients to browse photographer profiles, view pricing,
              make bookings, and leave reviews after completed sessions.
              Photographers can create their profiles, manage booking requests,
              and build trust through client feedback.
            </p>

            <p>
              The main purpose of Framely is to simplify the process of finding and booking
              photographers for different occasions such as weddings, events,
              portraits, and personal projects.
            </p>

          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}