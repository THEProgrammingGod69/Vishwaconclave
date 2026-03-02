"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const scrollToAbout = () => {
    const element = document.getElementById("about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/VC_team.jpg"
          alt="Vishwaconclave Event"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0b1f3a]/85"></div>
      </div>
{/* text-6xl sm:text-8xl font-bold text-primary border-4 border-primary px-8 py-4 rounded-lg */}
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Logo/Brand */}
          <div className="flex justify-center">
            <img
              src="/images/VC_main.png"
              alt="Vishwaconclave Logo"
              className="h-80"
            />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            <span className="block">Vishwaconclave</span>
            <span className="block text-primary">VIT Pune</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Thoughts begin here.
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <Button
              onClick={scrollToAbout}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-secondary text-lg px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Learn More
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary" />
        </div>
      </div>
    </section>
  )
}
