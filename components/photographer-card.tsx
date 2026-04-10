import Image from "next/image"
import Link from "next/link"
import { MapPin, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Photographer } from "@/lib/data"

interface PhotographerCardProps {
  photographer: Photographer
}

export function PhotographerCard({ photographer }: PhotographerCardProps) {
  return (
    <Link href={`/photographers/${String(photographer.id)}`}>
      <Card className="overflow-hidden hover:shadow-md transition">
        <div className="relative aspect-[4/3]">
          <Image
            src={photographer.coverImage || "/placeholder.svg"}
            alt={photographer.name}
            fill
            className="object-cover"
          />

          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
            <div>
              <h3 className="text-lg font-semibold">{photographer.name}</h3>
              <div className="flex items-center gap-1 text-sm">
                <MapPin className="h-4 w-4" />
                {photographer.location}
              </div>
            </div>

            <div className="flex items-center gap-1 bg-white text-black px-2 py-1 rounded text-sm">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              {photographer.rating || 0}
            </div>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {photographer.specialty.map((item) => (
              <Badge key={item} variant="secondary">
                {item}
              </Badge>
            ))}
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {photographer.reviewCount} reviews
            </span>

            <span className="font-semibold">
              ${photographer.priceRange.min}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}