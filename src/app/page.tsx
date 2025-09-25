"use client"
import type { WorkerType } from "@/types/workers"
import { useState, useEffect, useRef, Suspense } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import WorkerCard from "@/components/ui/worker-card"

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const initialWorkersData: WorkerType[] = [
  {
    id: "1",
    name: "Alice Smith",
    service: "Plumbing",
    pricePerDay: 250,
    image: "/worker-profile-picture.jpg",
    rating: 4.8,
    reviews: 120,
  },
  {
    id: "2",
    name: "Bob Johnson",
    service: "Electrician",
    pricePerDay: 300,
    image: "/worker-profile-picture.jpg",
    rating: 4.5,
    reviews: 90,
  },
  {
    id: "3",
    name: "Charlie Brown",
    service: "Gardening",
    pricePerDay: 180,
    image: "/worker-profile-picture.jpg",
    rating: 4.9,
    reviews: 150,
  },
  {
    id: "4",
    name: "Diana Prince",
    service: "Cleaning",
    pricePerDay: 200,
    image: "/worker-profile-picture.jpg",
    rating: 4.7,
    reviews: 110,
  },
  {
    id: "5",
    name: "Eve Adams",
    service: "Painting",
    pricePerDay: 280,
    image: "/worker-profile-picture.jpg",
    rating: 4.6,
    reviews: 80,
  },
  {
    id: "6",
    name: "Frank White",
    service: "Carpentry",
    pricePerDay: 320,
    image: "/worker-profile-picture.jpg",
    rating: 4.9,
    reviews: 130,
  },
  {
    id: "7",
    name: "Grace Lee",
    service: "Plumbing",
    pricePerDay: 260,
    image: "/worker-profile-picture.jpg",
    rating: 4.7,
    reviews: 95,
  },
  {
    id: "8",
    name: "Henry Green",
    service: "Electrician",
    pricePerDay: 310,
    image: "/worker-profile-picture.jpg",
    rating: 4.4,
    reviews: 70,
  },
  {
    id: "9",
    name: "Ivy King",
    service: "Gardening",
    pricePerDay: 190,
    image: "/worker-profile-picture.jpg",
    rating: 4.8,
    reviews: 100,
  },
  {
    id: "10",
    name: "Jack Hall",
    service: "Cleaning",
    pricePerDay: 210,
    image: "/worker-profile-picture.jpg",
    rating: 4.6,
    reviews: 85,
  },
]

export default function WorkersPage() {
  const [workersData, setWorkersData] = useState<WorkerType[]>([])
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState<string>("")
  const [filteredWorkers, setFilteredWorkers] = useState<WorkerType[]>([])
  const [selectedService, setSelectedService] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("name")
  const [isLoading, setIsLoading] = useState(true)

  const titleRef = useRef<HTMLHeadingElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true)
        const response = await import("../../workers.json"); 
        const validWorkers = response.default
          .filter((worker: WorkerType) => worker.pricePerDay > 0)
          .filter((worker: WorkerType) => worker.id !== null)

        setWorkersData(validWorkers)
        setFilteredWorkers(validWorkers)
        setIsLoading(false)
      } catch (error) {
        console.error("Failed to load workers:", error)
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300) // 300ms debounce delay

    return () => {
      clearTimeout(handler)
    }
  }, [searchTerm])

  // Filter and sort logic
  useEffect(() => {
    let filtered = workersData

    // Filter by service
    if (selectedService !== "all") {
      filtered = filtered.filter((worker) => worker.service.toLowerCase().includes(selectedService.toLowerCase()))
    }

    // Filter by name search
    if (debouncedSearchTerm.trim() !== "") {
      filtered = filtered.filter((worker) => worker.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()))
    }

    // Sort workers
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "price-low":
          return a.pricePerDay - b.pricePerDay
        case "price-high":
          return b.pricePerDay - a.pricePerDay
        case "service":
          return a.service.localeCompare(b.service)
        default:
          return 0
      }
    })

    setFilteredWorkers(filtered)
  }, [workersData, selectedService, sortBy, debouncedSearchTerm])

  // GSAP Animations
  useEffect(() => {
    if (isLoading) return

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current, { opacity: 0, y: 50,scale:0.8 }, { opacity: 1, y: 0, duration: 1.5,scale:1, ease: "power3.out" })

    })

    return () => ctx.revert()
  }, [filteredWorkers, isLoading]) // Added filteredWorkers to dependency array for cards animation

  // Get unique services for filter
  const uniqueServices = Array.from(new Set(workersData.map((worker) => worker.service)))

  const addToRefs = (el: HTMLDivElement) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading our amazing workers...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen scroll-smooth bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1
            ref={titleRef}
            className="text-5xl md:text-7xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Our Expert Workers
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 text-center max-w-3xl mx-auto">
            Meet our skilled professionals ready to help you with any task
          </p>
        </div>
      </div>

      <div className="container mx-auto md:px-0 px-4 py-12">
        {/* Filters Section */}
        <div className="mb-12 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Service Filter */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Filter by Service</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="all">All Services</option>
                {uniqueServices.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Sort by</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
                <option value="service">Service Type</option>
              </select>
            </div>

            {/* Search Filter */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Search by Name</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Enter worker name..."
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-300 text-lg">
            Showing <span className="text-blue-400 font-semibold">{filteredWorkers.length}</span> workers
          </p>
        </div>

        {/* Workers Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <Suspense fallback={<div>Loading Cards...</div>}>
            {filteredWorkers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} addToRefs={addToRefs} />
            ))}
          </Suspense>
        </div>

        {/* No Results */}
        {filteredWorkers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No workers found matching your criteria.</p>
            <button
              onClick={() => {
                setSelectedService("all")
                setSortBy("name")
              }}
              className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
