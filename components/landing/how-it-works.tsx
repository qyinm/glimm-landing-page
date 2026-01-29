"use client"

import { Bell, Camera, Archive } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Bell,
    title: "Get notified",
    description: "Random notifications throughout your day, at moments you'd never think to capture.",
  },
  {
    number: "02",
    icon: Camera,
    title: "Capture the moment",
    description: "Snap a quick photo of whatever you're doing, wherever you are. Takes 3 seconds.",
  },
  {
    number: "03",
    icon: Archive,
    title: "Build your archive",
    description: "Over time, create a genuine record of your everyday life. Authentic, unfiltered, real.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 bg-gradient-to-b from-background to-secondary/30 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How glimm works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple enough to never skip, meaningful enough to treasure forever.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-0.5 bg-border" />
          
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`text-center relative animate-fade-up animation-delay-${(index + 1) * 100}`}
            >
              {/* Step number circle */}
              <div className="w-32 h-32 mx-auto mb-6 relative">
                <div className="absolute inset-0 glass-card rounded-full flex items-center justify-center">
                  <step.icon className="w-12 h-12 text-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-bold">
                  {step.number}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
