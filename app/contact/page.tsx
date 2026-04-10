import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-6">
            Contact
          </h1>

          <div className="space-y-6 text-muted-foreground leading-8">
            <p>
              For inquiries, support, or collaboration, please contact Framely through the details below.
            </p>

            <div className="space-y-3">
              <p>
                <span className="font-semibold text-foreground">Email:</span>{" "}
                support@framely.com
              </p>
              <p>
                <span className="font-semibold text-foreground">Phone:</span>{" "}
                +998 90 123 45 67
              </p>
              <p>
                <span className="font-semibold text-foreground">Address:</span>{" "}
                Tashkent, Uzbekistan
              </p>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}