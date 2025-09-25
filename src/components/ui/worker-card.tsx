"use client"
import type { WorkerType } from "@/types/workers"
import Image from "next/image"
import { useState } from "react"

type WorkerCardProps = {
  worker: WorkerTyp
}

export default function WorkerCard({ worker }: WorkerCardProps) {
  const [imagesLoaded, setImagesLoaded] = useState(0)

  return (
    <div
      className="group relative bg-gradient-to-b  from-gray-800/80 to-gray-900/80 backdrop-blur-sm 
      rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 
      border border-gray-400 hover:rotate-z-2 hover:scale-[105%]"
    >
      {/* Image Container */}
      <div className="relative w-full h-56 overflow-hidden">
        <Image
          src={worker.image || "/placeholder.svg?height=224&width=300&query=default worker image"}
          alt={worker.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onLoad={() => setImagesLoaded((prev) => prev + 1)}
          onError={(e) => {
            ;(e.target as HTMLImageElement).src = "/default-worker.png"
            setImagesLoaded((prev) => prev + 1)
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

        {/* Service Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-blue-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
            {worker.service}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors duration-300">
          {worker.name}
        </h2>

        <div className="flex items-center justify-between mt-4">
          <div className="text-xl font-bold items-center text-right flex">
            <p className="text-green-400">₹{Math.round(worker.pricePerDay)}</p>
            <p className="text-gray-400">/day</p>
          </div>
        </div>
      </div>
    </div>
  )
}
