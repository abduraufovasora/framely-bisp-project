import Link from "next/link"
import { Calendar, MoreHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Booking } from "@/lib/data"

interface BookingCardProps {
  booking: Booking
  variant?: "client" | "photographer"
  onStatusChange?: (id: number, status: Booking["status"]) => void
}

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  completed: "bg-blue-100 text-blue-800",
  cancelled: "bg-red-100 text-red-800",
}

export function BookingCard({
  booking,
  variant = "client",
  onStatusChange,
}: BookingCardProps) {
  const isPhotographer = variant === "photographer"
  const displayName = isPhotographer ? booking.clientName : booking.photographerName

  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground">
                  {displayName || "Booking"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Booking request
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Badge className={statusStyles[booking.status]}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </Badge>

                {isPhotographer && onStatusChange && booking.status === "pending" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onStatusChange(booking.id, "confirmed")}>
                        Confirm Booking
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onStatusChange(booking.id, "cancelled")}
                        className="text-destructive"
                      >
                        Cancel Booking
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>

            <div className="mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {new Date(booking.bookingDate).toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              {!isPhotographer && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/photographers/${booking.photographerId}`}>
                      View Profile
                    </Link>
                  </Button>

                  {booking.status === "completed" && (
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/review/new?photographerId=${booking.photographerId}`}>
                        Leave Review
                      </Link>
                    </Button>
                  )}
                </div>
              )}

              {isPhotographer && booking.status === "confirmed" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onStatusChange?.(booking.id, "completed")}
                >
                  Mark Complete
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}