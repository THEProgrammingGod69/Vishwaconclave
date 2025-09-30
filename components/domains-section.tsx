"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect, useCallback, useRef } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import {
  Palette,
  PenTool,
  Sparkles,
  BookOpen,
  DollarSign,
  Settings,
  Camera,
  Megaphone,
  TrendingUp,
  Play,
  Search,
  Handshake,
  Globe,
} from "lucide-react"

const domains = [
  { name: "Aesthetics", description: "Visual design and creative direction", icon: Palette },
  { name: "Content", description: "Content creation and storytelling", icon: PenTool },
  { name: "Creatives", description: "Artistic and creative solutions", icon: Sparkles },
  { name: "Curation", description: "Content and experience curation", icon: BookOpen },
  { name: "Finance", description: "Financial planning and management", icon: DollarSign },
  { name: "General Execution", description: "Project management and execution", icon: Settings },
  { name: "Media", description: "Media production and management", icon: Camera },
  { name: "Outreach", description: "Community engagement and outreach", icon: Megaphone },
  { name: "Public Reach & Branding", description: "Brand building and public relations", icon: TrendingUp },
  { name: "Production", description: "Event and content production", icon: Play },
  { name: "Research", description: "Research and analysis", icon: Search },
  { name: "Sponsorship", description: "Partnership and sponsorship management", icon: Handshake },
  { name: "Website", description: "Web development and digital presence", icon: Globe },
]

export function DomainsSection() {
  const itemsPerView = 4
  const [api, setApi] = useState<CarouselApi | null>(null)
  const [selectedSnap, setSelectedSnap] = useState(0)
  const lastStartIndex = Math.max(0, domains.length - itemsPerView)
  const wheelLock = useRef<number | null>(null)

  const scrollToGroup = useCallback(
    (startIndex: number) => {
      api?.scrollTo(startIndex)
    },
    [api],
  )

  const scrollPrevGroup = useCallback(() => {
    const target = Math.max(0, selectedSnap - itemsPerView)
    scrollToGroup(target)
  }, [selectedSnap, scrollToGroup])

  const scrollNextGroup = useCallback(() => {
    const target = Math.min(lastStartIndex, selectedSnap + itemsPerView)
    scrollToGroup(target)
  }, [lastStartIndex, selectedSnap, scrollToGroup])

  useEffect(() => {
    if (!api) return
    const onSelect = () => setSelectedSnap(api.selectedScrollSnap())
    onSelect()
    api.on("select", onSelect)
    api.on("reInit", onSelect)
    return () => {
      api.off("select", onSelect)
      api.off("reInit", onSelect)
    }
  }, [api])

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (!api) return
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      e.preventDefault()
      if (wheelLock.current) return
      if (e.deltaY > 0) {
        scrollNextGroup()
      } else {
        scrollPrevGroup()
      }
      wheelLock.current = window.setTimeout(() => {
        wheelLock.current = null
      }, 280)
    },
    [api, scrollNextGroup, scrollPrevGroup],
  )

  return (
    <section id="domains" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/20 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Domains</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore the diverse domains where our members contribute their expertise and passion
          </p>
        </div>

        {/* Desktop Carousel with sliding animation */}
        <div className="hidden lg:block">
          <Carousel
            opts={{ align: "start", containScroll: "trimSnaps" }}
            setApi={setApi}
            className="relative"
            onWheel={handleWheel}
          >
            <CarouselContent className="-ml-4">
              {domains.map((domain) => {
                const IconComponent = domain.icon
                return (
                  <CarouselItem key={domain.name} className="pl-4 md:basis-1/2 lg:basis-1/4">
                    <Card className="bg-card border-border hover:border-primary transition-all duration-300 transform hover:scale-105 h-full">
                      <CardContent className="p-6 text-center h-full flex flex-col justify-between">
                        <div>
                          <IconComponent className="h-12 w-12 text-primary mx-auto mb-4" />
                          <h3 className="font-semibold text-card-foreground mb-3 text-lg">{domain.name}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{domain.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                )
              })}
            </CarouselContent>

            {/* Navigation Buttons */}
            <CarouselPrevious
              onClick={scrollPrevGroup}
              className="top-1/2 -translate-y-1/2 -left-6 bg-card/70 backdrop-blur-sm border-border hover:border-primary"
            />
            <CarouselNext
              onClick={scrollNextGroup}
              className="top-1/2 -translate-y-1/2 -right-6 bg-card/70 backdrop-blur-sm border-border hover:border-primary"
            />
          </Carousel>
        </div>

        {/* Mobile/Tablet Grid remains the same */}
        <div className="lg:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {domains.map((domain) => {
              const IconComponent = domain.icon
              return (
                <Card
                  key={domain.name}
                  className="bg-card border-border hover:border-primary transition-all duration-300"
                >
                  <CardContent className="p-6 text-center">
                    <IconComponent className="h-10 w-10 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold text-card-foreground mb-2">{domain.name}</h3>
                    <p className="text-sm text-muted-foreground">{domain.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="hidden lg:flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(domains.length / itemsPerView) }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index * itemsPerView)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                Math.floor(selectedSnap / itemsPerView) === index ? "bg-primary" : "bg-muted"
              }`}
              aria-label={`Go to slide group ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
